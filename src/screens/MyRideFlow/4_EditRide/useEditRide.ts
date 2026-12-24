import {
  useFocusEffect,
  useRoute,
  type RouteProp,
} from '@react-navigation/native';
import { useCallback, useMemo, useState } from 'react';
import { showNotification } from '@/components/organisms/GlobalNotification/GlobalNotification';
import { NotificationType, UserType } from '@/constants/enums';
import { useLocale } from '@/constants/localization';
import { useAppNavigation } from '@/hooks/useAppNavigation';
import { type RootStackParamList } from '@/navigation/types';
import { RideService } from '@/serviceManager/RideService';
import type { VendorDriver } from '@/serviceManager/VendorService';
import { useAuthStore } from '@/store/useAuthStore';
import { useVendorDriversStore } from '@/store/useVendorDriversStore';
import { getErrorMessage } from '@/utils/error';

const getMaxPassengerSeats = (vehicleSeater?: string): number =>
  String(vehicleSeater || '').includes('7') ? 6 : 4;

export const useEditRide = () => {
  const { goBack } = useAppNavigation();
  const route = useRoute<RouteProp<RootStackParamList, 'EditRide'>>();
  const { editRide: t, common: tCommon } = useLocale();
  const user = useAuthStore(s => s.user);
  const isVendor =
    String(user?.userType || '').toUpperCase() === UserType.VENDOR;

  const {
    rideId,
    totalSeats: initialTotalSeats,
    bookedSeats = 0,
    canEditSeats = false,
    vehicleSeater,
    driverId: initialDriverId = null,
    startTime,
    endTime,
  } = route.params;

  const drivers = useVendorDriversStore(s => s.drivers);
  const fetchDrivers = useVendorDriversStore(s => s.fetchDrivers);

  const [totalSeats, setTotalSeats] = useState<number>(
    Math.max(initialTotalSeats || 1, bookedSeats, 1),
  );
  const [selectedDriverId, setSelectedDriverId] = useState<number | null>(
    initialDriverId ?? null,
  );
  const [isLoadingDrivers, setIsLoadingDrivers] = useState(
    isVendor && drivers.length === 0,
  );
  const [isSaving, setIsSaving] = useState(false);

  const maxSeats = useMemo(
    () => Math.max(getMaxPassengerSeats(vehicleSeater), initialTotalSeats || 1),
    [vehicleSeater, initialTotalSeats],
  );
  const minSeats = Math.max(1, bookedSeats);
  const seatsChanged = canEditSeats && totalSeats !== initialTotalSeats;
  const driverChanged = isVendor && selectedDriverId !== (initialDriverId ?? null);
  const hasChanges = seatsChanged || driverChanged;

  useFocusEffect(
    useCallback(() => {
      if (!isVendor) return;
      if (useVendorDriversStore.getState().drivers.length === 0) {
        setIsLoadingDrivers(true);
      }
      fetchDrivers({ startTime, endTime })
        .catch(() => undefined)
        .finally(() => setIsLoadingDrivers(false));
    }, [isVendor, fetchDrivers, startTime, endTime]),
  );

  const handleIncrementSeats = useCallback(() => {
    setTotalSeats(prev => (prev < maxSeats ? prev + 1 : prev));
  }, [maxSeats]);

  const handleDecrementSeats = useCallback(() => {
    setTotalSeats(prev => (prev > minSeats ? prev - 1 : prev));
  }, [minSeats]);

  const handleSelectDriver = useCallback((driver: VendorDriver | null) => {
    setSelectedDriverId(driver ? driver.id : null);
  }, []);

  const handleSave = useCallback(async () => {
    if (!hasChanges || (canEditSeats && totalSeats < minSeats)) {
      return;
    }

    setIsSaving(true);
    try {
      let successMsg = t.successMessage;

      if (seatsChanged) {
        const res = await RideService.updateRideSeats(rideId, {
          seatCount: totalSeats,
        });
        if (res?.message && typeof res.message === 'string') {
          successMsg = res.message;
        }
      }

      if (driverChanged) {
        if (selectedDriverId !== null) {
          await RideService.assignRideDriver(rideId, {
            driverId: selectedDriverId,
          });
        } else {
          await RideService.removeRideDriver(rideId);
        }
      }

      showNotification(NotificationType.SUCCESS, t.successTitle, successMsg);
      goBack();
    } catch (error) {
      showNotification(
        NotificationType.ERROR,
        tCommon.error,
        getErrorMessage(error, t.errorMessage),
      );
    } finally {
      setIsSaving(false);
    }
  }, [
    hasChanges,
    canEditSeats,
    totalSeats,
    minSeats,
    seatsChanged,
    driverChanged,
    selectedDriverId,
    rideId,
    t.successTitle,
    t.successMessage,
    t.errorMessage,
    tCommon.error,
    goBack,
  ]);

  return {
    canEditSeats,
    totalSeats,
    minSeats,
    maxSeats,
    bookedSeats,
    handleIncrementSeats,
    handleDecrementSeats,
    isVendor,
    drivers,
    selectedDriverId,
    isLoadingDrivers,
    handleSelectDriver,
    hasChanges,
    isSaving,
    handleBack: goBack,
    handleSave,
  };
};
