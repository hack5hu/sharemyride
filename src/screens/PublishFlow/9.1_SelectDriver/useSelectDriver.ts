import {
  useFocusEffect,
  useRoute,
  type RouteProp,
} from '@react-navigation/native';
import { useCallback, useMemo, useState } from 'react';
import { showNotification } from '@/components/organisms/GlobalNotification/GlobalNotification';
import { NotificationType } from '@/constants/enums';
import { useLocale } from '@/constants/localization';
import { useAppNavigation } from '@/hooks/useAppNavigation';
import { type RootStackParamList } from '@/navigation/types';
import { type VendorDriver } from '@/serviceManager/VendorService';
import { useRidePublishStore } from '@/store/useRidePublishStore';
import {
  computeDriverWindow,
  useVendorDriversStore,
} from '@/store/useVendorDriversStore';
import { getErrorMessage } from '@/utils/error';

export const useSelectDriver = () => {
  const { goBack, navigate } = useAppNavigation();
  const { vendor: tVendor, common: tCommon } = useLocale();
  const route = useRoute<RouteProp<RootStackParamList, 'SelectDriver'>>();
  const nextScreen = route.params?.nextScreen;
  const {
    departureDate,
    departureTime,
    routeDetails,
    driverId,
    driverName,
    setAssignedDriver,
  } = useRidePublishStore();

  const drivers = useVendorDriversStore(state => state.drivers);
  const storeFetchDrivers = useVendorDriversStore(state => state.fetchDrivers);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(drivers.length === 0);
  const [selectedId, setSelectedId] = useState<number | null>(driverId);
  const [selectedName, setSelectedName] = useState<string | null>(driverName);

  const fetchDrivers = useCallback(async () => {
    if (useVendorDriversStore.getState().drivers.length === 0) {
      setIsLoading(true);
    }
    try {
      const window = computeDriverWindow(
        departureDate,
        departureTime,
        routeDetails?.totalDurationSeconds,
      );
      await storeFetchDrivers(window);
    } catch (error) {
      showNotification(
        NotificationType.ERROR,
        tCommon.error,
        getErrorMessage(error, tVendor.errorLoadDrivers),
      );
    } finally {
      setIsLoading(false);
    }
  }, [
    departureDate,
    departureTime,
    routeDetails?.totalDurationSeconds,
    storeFetchDrivers,
    tCommon.error,
    tVendor.errorLoadDrivers,
  ]);

  useFocusEffect(
    useCallback(() => {
      fetchDrivers();
    }, [fetchDrivers]),
  );

  const filteredDrivers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return drivers;

    return drivers.filter(
      d =>
        d.name.toLowerCase().includes(q) ||
        d.phoneNumber.toLowerCase().includes(q),
    );
  }, [drivers, searchQuery]);

  const handleSelectDriver = useCallback((driver: VendorDriver | null) => {
    if (!driver) {
      setSelectedId(null);
      setSelectedName(null);

      return;
    }
    setSelectedId(driver.id);
    setSelectedName(driver.name);
  }, []);

  const handleConfirm = useCallback(() => {
    setAssignedDriver(selectedId, selectedName);
    if (nextScreen === 'SummaryPublish') {
      navigate('SummaryPublish');

      return;
    }
    goBack();
  }, [goBack, navigate, nextScreen, selectedId, selectedName, setAssignedDriver]);

  const handleAddDriver = useCallback(() => {
    navigate('VendorDrivers');
  }, [navigate]);

  return {
    drivers: filteredDrivers,
    selectedDriverId: selectedId,
    searchQuery,
    isLoading,
    confirmLabel:
      nextScreen === 'SummaryPublish'
        ? tVendor.continueLabel
        : tVendor.doneLabel,
    handleSearchChange: setSearchQuery,
    handleSelectDriver,
    handleConfirm,
    handleAddDriver,
    handleBack: goBack,
  };
};
