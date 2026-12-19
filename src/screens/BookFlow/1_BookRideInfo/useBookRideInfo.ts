import { useFocusEffect } from '@react-navigation/native';
import { format, isBefore, startOfDay } from 'date-fns';
import { useState, useCallback, useEffect, useRef } from 'react';
import { BackHandler, ToastAndroid } from 'react-native';
import { showNotification } from '@/components/organisms/GlobalNotification/GlobalNotification';
import { NotificationType, RideType } from '@/constants/enums';
import { useLocale } from '@/constants/localization';
import { useAppNavigation } from '@/hooks/useAppNavigation';
import { useTranslation } from '@/hooks/useTranslation';
import { AnalyticsService, AnalyticsEvent } from '@/serviceManager/AnalyticsService';
import { RideService, type SearchRidePayload } from '@/serviceManager/RideService';
import { useBookRideStore, type RecentSearch } from '@/store/useBookRideStore';
import { useLiveRideStore } from '@/store/useLiveRideStore';
import { getErrorMessage } from '@/utils/error';
import { usePendingReview } from './usePendingReview';

export const useBookRideInfo = () => {
  const { navigate } = useAppNavigation();
  const { bookRideInfo: t } = useLocale();
  const { t: translate } = useTranslation();
  const [isSearching, setIsSearching] = useState(false);
  const [isSwapped, setIsSwapped] = useState(false);

  const {
    startLocation,
    destinationLocation,
    travelDate,
    seatCount,
    searchRadiusKm,
    recentSearches,
    rideType,
  } = useBookRideStore();

  const handlePressPickup = useCallback(() => {
    navigate('MapPicker', {
      type: 'start',
      module: 'search',
      returnTo: 'BookRideInfo',
    });
  }, [navigate]);

  const handlePressDestination = useCallback(() => {
    navigate('MapPicker', {
      type: 'destination',
      module: 'search',
      returnTo: 'BookRideInfo',
    });
  }, [navigate]);

  const handleSwapLocations = useCallback(() => {
    setIsSwapped(prev => !prev);
    const store = useBookRideStore.getState();
    const currentStart = store.startLocation;
    const currentDest = store.destinationLocation;

    store.setStartLocation(currentDest);
    store.setDestinationLocation(currentStart);
  }, []);

  const handleOpenDatePicker = useCallback(() => {
    navigate('BookDateSelection');
  }, [navigate]);

  const incrementPeople = useCallback(() => {
    const store = useBookRideStore.getState();
    store.setSeatCount(Math.min(store.seatCount + 1, 6));
  }, []);

  const decrementPeople = useCallback(() => {
    const store = useBookRideStore.getState();
    store.setSeatCount(Math.max(store.seatCount - 1, 1));
  }, []);

  const handleIncrementRadius = useCallback(() => {
    const store = useBookRideStore.getState();
    const current = store.searchRadiusKm || 25;
    const next = Math.min(50, Math.floor(current / 5) * 5 + 5);
    store.setSearchRadiusKm(next);
  }, []);

  const handleDecrementRadius = useCallback(() => {
    const store = useBookRideStore.getState();
    const current = store.searchRadiusKm || 25;
    const prev = Math.ceil(current / 5) * 5 - 5;
    store.setSearchRadiusKm(Math.max(5, prev));
  }, []);

  const handleSetRadius = useCallback((radius: number) => {
    const store = useBookRideStore.getState();
    store.setSearchRadiusKm(Math.max(5, Math.min(50, radius)));
  }, []);

  const handleSearchRides = useCallback(async () => {
    const store = useBookRideStore.getState();
    const {
      startLocation: curStart,
      destinationLocation: curDest,
      travelDate: curDate,
      seatCount: curSeats,
      addRecentSearch,
      setSearchResults,
      rideType: curType,
    } = store;

    if (curStart && curDest) {
      const selectedDate = curDate ? new Date(curDate) : new Date();
      if (isBefore(selectedDate, startOfDay(new Date()))) {
        store.setTravelDate(null);
        navigate('BookDateSelection');

        return;
      }

      try {
        setIsSearching(true);
        const radiusKm = store.searchRadiusKm || 25;
        const payload: SearchRidePayload = {
          sourceLat: curStart.latitude,
          sourceLon: curStart.longitude,
          destLat: curDest.latitude,
          destLon: curDest.longitude,
          travelDate: format(selectedDate, "yyyy-MM-dd'T'HH:mm:ss"),
          requestedSeats: curSeats,
          radiusInMeters: radiusKm * 1000,
          page: 0,
          size: 15,
        };

        if (!curDate) {
          store.setTravelDate(format(selectedDate, "yyyy-MM-dd'T'HH:mm:ss"));
        }

        addRecentSearch({
          startLocation: curStart,
          destinationLocation: curDest,
          travelDate: format(selectedDate, "yyyy-MM-dd'T'HH:mm:ss"),
          seatCount: curSeats,
        });

        AnalyticsService.logEvent(AnalyticsEvent.SEARCH_RIDE, {
          source: curStart.address,
          destination: curDest.address,
          seat_count: curSeats,
        });

        const results = await RideService.searchRides(payload);
        const ridesList =
          results?.rides ||
          results?.data ||
          (Array.isArray(results) ? results : []);
        setSearchResults(ridesList);

        if (curType === RideType.LOCAL) {
          navigate('LocalRideResults');
        } else {
          navigate('AvailableRides');
        }
      } catch (error: any) {
        console.error('Failed to search rides:', error);
        showNotification(
          NotificationType.ERROR,
          translate('notification.defaultErrorTitle'),
          getErrorMessage(error, translate('notification.defaultErrorMessage')),
        );
        setIsSearching(false);
      }
    }
  }, [navigate]);

  const handleSelectRecentSearch = useCallback(
    (search: RecentSearch) => {
      const store = useBookRideStore.getState();
      store.setStartLocation(search.startLocation);
      store.setDestinationLocation(search.destinationLocation);
      store.setSeatCount(search.seatCount);

      const selectedDate = new Date(search.travelDate);
      if (isBefore(selectedDate, startOfDay(new Date()))) {
        store.setTravelDate(null);
        navigate('BookDateSelection');
      } else {
        store.setTravelDate(search.travelDate);
      }
    },
    [navigate],
  );

  const handleSetRideType = useCallback((type: RideType) => {
    useBookRideStore.getState().setRideType(type);
  }, []);

  const handleClearRecentSearches = useCallback(() => {
    useBookRideStore.getState().clearRecentSearches();
  }, []);

  const {
    pendingReview,
    pendingCount,
    checkPendingReview,
    handleRateReview,
    handleDismissReview,
  } = usePendingReview();

  const {
    activeRide,
    isBannerDismissed,
    fetchLiveStatus,
  } = useLiveRideStore();

  const handlePressActiveRide = useCallback(() => {
    if (!activeRide?.rideId) return;
    navigate('ActiveRide', {
      rideId: activeRide.rideId,
      role: activeRide.role,
    });
  }, [activeRide, navigate]);

  useFocusEffect(
    useCallback(() => {
      setIsSearching(false);
      checkPendingReview();
      fetchLiveStatus();
      let backPressCount = 0;
      const onBackPress = () => {
        if (backPressCount === 0) {
          backPressCount++;
          ToastAndroid.show(
            'Press back again to exit the app',
            ToastAndroid.SHORT,
          );
          setTimeout(() => {
            backPressCount = 0;
          }, 2000);

          return true;
        } else {
          BackHandler.exitApp();

          return true;
        }
      };

      const subscription = BackHandler.addEventListener(
        'hardwareBackPress',
        onBackPress,
      );

      return () => {
        subscription.remove();
      };
    }, [checkPendingReview, fetchLiveStatus]),
  );

  return {
    pickup: startLocation?.address || '',
    destination: destinationLocation?.address || '',
    travelDate: travelDate ? new Date(travelDate) : new Date(),
    peopleCount: seatCount,
    radiusKm: searchRadiusKm,
    isSearching,
    isSwapped,
    recentSearches,
    handlePressPickup,
    handlePressDestination,
    handleSwapLocations,
    handleOpenDatePicker,
    incrementPeople,
    decrementPeople,
    handleIncrementRadius,
    handleDecrementRadius,
    handleSetRadius,
    handleSearchRides,
    handleSelectRecentSearch,
    clearRecentSearches: handleClearRecentSearches,
    t,
    rideType,
    setRideType: handleSetRideType,
    pendingReview,
    pendingReviewCount: pendingCount,
    handleRateReview,
    handleDismissReview,
    activeRide,
    isBannerDismissed,
    handlePressActiveRide,
  };
};
