import { useRoute, type RouteProp, useFocusEffect } from '@react-navigation/native';
import debounce from 'lodash/debounce';
import { useState, useCallback, useRef, useEffect, useMemo } from 'react';
import { BackHandler } from 'react-native';
import { useAppNavigation } from '@/hooks/useAppNavigation';
import { type RootStackParamList } from '@/navigation/types';
import {
  LocationService,
  type OlaPrediction,
} from '@/serviceManager/LocationService';
import { useBookRideStore } from '@/store/useBookRideStore';
import { type Location, useLocationStore } from '@/store/useLocationStore';
import { useRidePublishStore } from '@/store/useRidePublishStore';
import { formatDisplayAddress } from '@/utils/address';
import { Logger } from '@/utils/logger';
import { requestLocationPermission, checkGpsAndPrompt } from '@/utils/permissionUtils';

const DEFAULT_REGION = {
  latitude: 12.9716, // Bengaluru
  longitude: 77.5946,
};

type MapPickerRouteProp = RouteProp<RootStackParamList, 'MapPicker'>;

const EMPTY_HISTORY: Location[] = [];

export const useMapPicker = () => {
  const navigation = useAppNavigation();
  const route = useRoute<MapPickerRouteProp>();

  const pickerType = route.params?.type || 'start';
  const module = (route.params as any)?.module || 'publish';
  const contextKey = `${module}_${pickerType}`;

  const mapRef = useRef<any>(null);
  const cameraRef = useRef<any>(null);
  const [region, setRegion] = useState(DEFAULT_REGION);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<Location[]>([]);
  const [selectedLocation, setSelectedLocation] = useState<Location | null>(
    null,
  );
  const [isReverseGeocoding, setIsReverseGeocoding] = useState(false);
  const [isInitiallyCentered, setIsInitiallyCentered] = useState(false);
  const [isMapVisible, setIsMapVisible] = useState(false);
  const [isMapMounted, setIsMapMountedState] = useState(module === 'publish');
  const [userLocation, setUserLocation] = useState<[number, number] | null>(
    null,
  );
  const [userHeading, setUserHeading] = useState<number>(0);
  const [isMoving, setIsMoving] = useState(false);
  const [hasPermission, setHasPermission] = useState(false);
  // Ref to track last processed center to avoid duplicate geocode calls
  const lastCenterRef = useRef<[number, number] | null>(null);
  // Ref to keep current zoom level (used in handleZoom handlers)
  const zoomRef = useRef<number>(15); // default initial zoom

  // Request location permission on mount
  useEffect(() => {
    const requestPermission = async () => {
      try {
        const granted = await requestLocationPermission();
        setHasPermission(granted);
      } catch (error) {
        console.warn('Permission request error:', error);
      }
    };

    // Small delay to ensure Activity is attached on Android
    const timer = setTimeout(requestPermission, 500);

    return () => clearTimeout(timer);
  }, []);

  // Handle hardware back button presses
  useFocusEffect(
    useCallback(() => {
      const onBackPress = () => {
        if (isMapVisible) {
          setIsMapVisible(false);
          setSelectedLocation(null);

          return true; // Intercepted
        }

        return false; // Let navigation handle it
      };

      const subscription = BackHandler.addEventListener(
        'hardwareBackPress',
        onBackPress,
      );

      return () => subscription.remove();
    }, [isMapVisible]),
  );

  // Scoped history derived from the current context
  const addSearchHistory = useLocationStore(state => state.addSearchHistory);
  const history = useLocationStore(
    state => state.history[contextKey] || EMPTY_HISTORY,
  );

  const handleUserLocationUpdate = useCallback((location: any) => {
    if (location?.coords) {
      setUserLocation([location.coords.longitude, location.coords.latitude]);
      if (location.coords.heading !== undefined) {
        setUserHeading(location.coords.heading);
      }
    }
  }, []);

  const handleLocateMe = useCallback(async () => {
    if (userLocation) {
      cameraRef.current?.setStop({
        center: userLocation,
        zoom: 17,
        duration: 1000,
      });
    } else {
      await checkGpsAndPrompt();
    }
  }, [userLocation]);

  const handleZoom = useCallback((increment: number) => {
    const newZoom = Math.min(Math.max(zoomRef.current + increment, 3), 20);
    zoomRef.current = newZoom;

    cameraRef.current?.setStop({
      zoom: newZoom,
      duration: 300,
    });
  }, []);

  const handleZoomIn = useCallback(() => handleZoom(1), [handleZoom]);
  const handleZoomOut = useCallback(() => handleZoom(-1), [handleZoom]);

  // Debounced search logic – memoized via useMemo to avoid recreation on each render
  const debouncedSearch = useMemo(
    () =>
      debounce(async (query: string) => {
      if (query.trim().length > 2) {
        try {
          const predictions = await LocationService.autocomplete(query);
          const mappedResults: Location[] = predictions
            .filter(
              (p: OlaPrediction) =>
                p?.geometry?.location?.lat != null &&
                p?.geometry?.location?.lng != null,
            )
            .map((p: OlaPrediction) => ({
              id: p?.place_id,
              name: p?.structured_formatting?.main_text || p?.description,
              address: formatDisplayAddress(
                p?.description || p?.structured_formatting?.secondary_text,
              ),
              latitude: p?.geometry?.location?.lat,
              longitude: p?.geometry?.location?.lng,
            }));
          setSearchResults(mappedResults);
        } catch (error) {
          Logger.error('[MapPicker] debouncedSearch error:', error);
          setSearchResults([]);
        }
      } else {
        setSearchResults([]);
      }
    }, 500),
    [],
  );

  useEffect(() => {
    debouncedSearch(searchQuery);
  }, [searchQuery, debouncedSearch]);

  // Reset UI whenever we switch between source / destination / middleStop
  // This guarantees the user always sees the search list first.
  useEffect(() => {
    setIsMapVisible(false);
    setSelectedLocation(null);
    setSearchQuery('');
    setSearchResults([]);
  }, [pickerType]);

  const handleBackPress = useCallback(() => {
    if (isMapVisible) {
      setIsMapVisible(false);
      setSelectedLocation(null);
    } else {
      navigation.pop();
    }
  }, [navigation, isMapVisible]);

  const handleSearchSelect = useCallback(
    (location: Location) => {
      // Validate coordinates before proceeding — invalid values crash MapLibre
      if (
        location.latitude == null ||
        location.longitude == null ||
        isNaN(location.latitude) ||
        isNaN(location.longitude)
      ) {
        return;
      }

      if (module === 'book' || module === 'search') {
        addSearchHistory(location, contextKey);
        const store = useBookRideStore.getState();
        if (pickerType === 'start') {
          store.setStartLocation(location);
        } else {
          store.setDestinationLocation(location);
        }
        navigation.pop();

        return;
      }

      setSelectedLocation(location);
      setSearchQuery('');
      setSearchResults([]);
      setIsMapVisible(true);

      setRegion({
        latitude: location.latitude,
        longitude: location.longitude,
      });

      // Map is warm mounted, so we can setStop shortly after state updates
      setTimeout(() => {
        try {
          const controller = cameraRef.current || mapRef.current;
          controller?.setStop?.({
            center: [location.longitude, location.latitude],
            zoom: 17,
            duration: 1000,
          });
        } catch (e) {
          console.warn('Camera setStop failed:', e);
        }
      }, 100);
    },
    [module, pickerType, contextKey, addSearchHistory, navigation],
  );

  const handleRegionWillChange = useCallback(() => {
    setIsMoving(true);
  }, []);

  // Debounced reverse geocoding to prevent rapid API calls while panning
  const debouncedReverseGeocode = useMemo(
    () =>
      debounce(async (lat: number, lng: number) => {
      try {
        const geoData = await LocationService.reverseGeocode(lat, lng);
        setSelectedLocation(prev => ({
          id: `drag-${Date.now()}`,
          latitude: lat,
          longitude: lng,
          name: geoData.name || 'Picked Location',
          address: geoData.address || '',
        }));
      } catch (error) {
        console.warn('Reverse geocode error:', error);
      } finally {
        setIsReverseGeocoding(false);
      }
    }, 800),
    [],
  );

  const handleRegionChangeComplete = useCallback(
    (event: any) => {
      setIsMoving(false);
      // Guard: Only geocode if map is visible to user
      if (!isMapVisible) return;

      const viewState = event?.nativeEvent || event;
      if (!viewState?.center) return;
      const [longitude, latitude] = viewState.center;
      const currentZoom = viewState.zoom;

      // Prevent redundant reverse geocode if center hasn't changed
      const lastCenter = lastCenterRef.current;
      if (
        lastCenter &&
        Math.abs(lastCenter[0] - longitude) < 0.00001 &&
        Math.abs(lastCenter[1] - latitude) < 0.00001
      ) {
        return;
      }
      lastCenterRef.current = [longitude, latitude];
      if (currentZoom !== undefined) {
        zoomRef.current = currentZoom;
      }

      setIsReverseGeocoding(true);
      debouncedReverseGeocode(latitude, longitude);
    },
    [isMapVisible, debouncedReverseGeocode],
  );

  const handleConfirmLocation = useCallback(() => {
    if (!selectedLocation) {
      navigation.pop();

      return;
    }

    addSearchHistory(selectedLocation, contextKey);

    // Write directly to the correct store — no navigation params needed.
    // The parent screen already reads from this store reactively.
    if (module === 'publish') {
      const store = useRidePublishStore.getState();
      if (pickerType === 'start') {
        store.setStartLocation(selectedLocation);
      } else {
        store.setDestinationLocation(selectedLocation);
      }
    } else if (module === 'book' || module === 'search') {
      const store = useBookRideStore.getState();
      if (pickerType === 'start') {
        store.setStartLocation(selectedLocation);
      } else {
        store.setDestinationLocation(selectedLocation);
      }
    }

    navigation.pop();
  }, [
    navigation,
    selectedLocation,
    pickerType,
    module,
    addSearchHistory,
    contextKey,
  ]);

  return {
    pickerType,
    region,
    searchQuery,
    setSearchQuery,
    searchResults,
    history,
    selectedLocation,
    handleBackPress,
    handleSearchSelect,
    handleRegionChangeComplete,
    handleConfirmLocation,
    handleZoomIn,
    handleZoomOut,
    mapRef,
    cameraRef,
    isReverseGeocoding,
    isInitiallyCentered,
    setIsInitiallyCentered,
    isMapVisible,
    setIsMapVisible,
    currentZoom: zoomRef.current,
    handleLocateMe,
    handleUserLocationUpdate,
    userHeading,
    isMoving,
    handleRegionWillChange,
    hasPermission,
    isMapMounted,
  };
};
