import {
  useFocusEffect,
  useRoute,
  type RouteProp,
} from '@react-navigation/native';
import { addSeconds, format } from 'date-fns';
import { useCallback, useMemo, useState } from 'react';
import { showNotification } from '@/components/organisms/GlobalNotification/GlobalNotification';
import { NotificationType } from '@/constants/enums';
import { useLocale } from '@/constants/localization';
import { useAppNavigation } from '@/hooks/useAppNavigation';
import { type RootStackParamList } from '@/navigation/types';
import {
  VendorService,
  type VendorDriver,
} from '@/serviceManager/VendorService';
import { useRidePublishStore } from '@/store/useRidePublishStore';
import { getErrorMessage } from '@/utils/error';

const computeWindow = (
  departureDate: string | null,
  departureTime: string | null,
  durationSeconds?: number,
): { startTime?: string; endTime?: string } => {
  if (!departureDate || !departureTime) return {};
  const match = departureTime.match(/^(\d{1,2}):(\d{2}) (AM|PM)$/);
  if (!match) return {};
  const dateObj = new Date(departureDate);
  if (Number.isNaN(dateObj.getTime())) return {};
  const hours = (Number(match[1]) % 12) + (match[3] === 'PM' ? 12 : 0);
  dateObj.setHours(hours, Number(match[2]), 0, 0);

  return {
    startTime: format(dateObj, "yyyy-MM-dd'T'HH:mm:ss"),
    endTime: format(
      addSeconds(dateObj, durationSeconds || 3600),
      "yyyy-MM-dd'T'HH:mm:ss",
    ),
  };
};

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

  const [drivers, setDrivers] = useState<VendorDriver[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [selectedId, setSelectedId] = useState<number | null>(driverId);
  const [selectedName, setSelectedName] = useState<string | null>(driverName);

  const fetchDrivers = useCallback(async () => {
    setIsLoading(true);
    try {
      const window = computeWindow(
        departureDate,
        departureTime,
        routeDetails?.totalDurationSeconds,
      );
      const list = await VendorService.getDrivers(window);
      setDrivers(Array.isArray(list) ? list : []);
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
