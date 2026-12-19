import { useFocusEffect, useRoute } from '@react-navigation/native';
import { useCallback, useMemo, useState } from 'react';
import { Linking, Platform } from 'react-native';
import { showNotification } from '@/components/organisms/GlobalNotification/GlobalNotification';
import type { DriverCardProps } from '@/components/templates/RideInformationTemplate/components/DriverCard';
import type { RideCheckInVehicle } from '@/components/templates/RideCheckInTemplate';
import {
  CheckInRole,
  NotificationType,
  RideStatus,
} from '@/constants/enums';
import { useLocale } from '@/constants/localization';
import { useAppNavigation } from '@/hooks/useAppNavigation';
import { useRideCheckIn } from '@/screens/MyRideFlow/2_RideDetails/useRideCheckIn';
import { RideService } from '@/serviceManager/RideService';
import type { TimelinePoint } from '@/screens/BookFlow/3_AvailableRides/types';
import type { BoardingOtpPassengerEntry } from '@/types/rideCheckIn';
import { getErrorMessage } from '@/utils/error';
import { Logger } from '@/utils/logger';
import type { RideCheckInRouteProp } from './types.d';

interface RawRideDetail {
  role?: string;
  rideStatus?: string;
  status?: string;
  vehicle?: {
    company?: string;
    model?: string;
    plateNumber?: string;
    vehicleNumber?: string;
    numberPlate?: string;
    color?: string;
    type?: string;
  };
  driver?: {
    id?: string | number;
    userId?: string | number;
    name?: string;
    avatar?: string;
    photoUrl?: string;
    driverPhotoUrl?: string;
    phoneNumber?: string;
    phone?: string;
    rating?: number;
    rideCount?: number;
    totalRides?: number;
    isVerified?: boolean;
    hasRated?: boolean;
  };
  checkInEnabled?: boolean;
  boardingCode?: string | null;
  checkedInCount?: number;
  stops?: Array<{
    stopName?: string;
    name?: string;
    arrivalTime?: string;
  }>;
  passengers?: Array<Record<string, unknown>>;
  myBooking?: Record<string, unknown>;
  myBookingId?: string | number;
  bookingId?: string | number;
}

export const useRideCheckInScreen = () => {
  const navigation = useAppNavigation();
  const route = useRoute<RideCheckInRouteProp>();
  const { rideId } = route.params;
  const { boardingOtp: tOtp, common: tCommon } = useLocale();

  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [rideData, setRideData] = useState<RawRideDetail | null>(null);

  const fetchDetails = useCallback(
    async (silent = false) => {
      if (silent) {
        setIsRefreshing(true);
      } else {
        setIsLoading(true);
      }
      try {
        const data = (await RideService.getMyRideDetail(rideId)) as RawRideDetail;
        setRideData(data);
      } catch (error) {
        Logger.error('[RideCheckIn] Failed to load ride details:', error);
        showNotification(
          NotificationType.ERROR,
          tCommon.error,
          getErrorMessage(error, ''),
        );
      } finally {
        if (silent) {
          setIsRefreshing(false);
        } else {
          setIsLoading(false);
        }
      }
    },
    [rideId, tCommon.error],
  );

  const handleRefresh = useCallback(() => {
    fetchDetails(true);
  }, [fetchDetails]);

  useFocusEffect(
    useCallback(() => {
      fetchDetails();
    }, [fetchDetails]),
  );

  const isDriver = useMemo(
    () =>
      String(rideData?.role || '').toUpperCase() === CheckInRole.DRIVER,
    [rideData?.role],
  );

  const isCompleted = useMemo(
    () =>
      String(rideData?.rideStatus ?? rideData?.status ?? '').toUpperCase() ===
      RideStatus.COMPLETED,
    [rideData?.rideStatus, rideData?.status],
  );

  const vehicle = useMemo<RideCheckInVehicle | undefined>(() => {
    const v = rideData?.vehicle;
    if (!v) return undefined;

    return {
      company: v.company,
      model: v.model,
      plateNumber: v.plateNumber || v.vehicleNumber || v.numberPlate,
      color: v.color,
      type: v.type,
    };
  }, [rideData?.vehicle]);

  const driver = useMemo<DriverCardProps['driver'] | undefined>(() => {
    const d = rideData?.driver;
    if (!d) return undefined;

    return {
      id: String(d.id ?? d.userId ?? ''),
      name: d.name || '',
      avatar: d.avatar || d.photoUrl,
      driverPhotoUrl: d.driverPhotoUrl || d.photoUrl || d.avatar,
      phoneNumber: d.phoneNumber || d.phone,
      rating: Number(d.rating ?? 0),
      rideCount: Number(d.rideCount ?? d.totalRides ?? 0),
      isVerified: Boolean(d.isVerified),
      hasRated: Boolean(d.hasRated),
    };
  }, [rideData?.driver]);

  const rideCheckIn = useRideCheckIn({
    rideData,
    isDriver,
    onRefresh: fetchDetails,
  });

  const handleBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const handleChatPress = useCallback(
    (passenger: BoardingOtpPassengerEntry) => {
      navigation.navigate('ChatDetails', {
        userId: passenger.userId,
        name: passenger.name,
        avatarUri: passenger.avatar,
        rideId: String(rideId),
      });
    },
    [navigation, rideId],
  );

  const handleCallPress = useCallback(
    (passenger: BoardingOtpPassengerEntry) => {
      if (!passenger.phone) return;
      const sanitized = passenger.phone.replace(/[^0-9+]/g, '');
      const url = `${Platform.OS === 'ios' ? 'telprompt' : 'tel'}:${sanitized}`;
      Linking.canOpenURL(url)
        .then(supported => {
          if (supported) {
            Linking.openURL(url);
          } else {
            showNotification(
              NotificationType.WARNING,
              tCommon.error,
              tOtp.callingUnavailable,
            );
          }
        })
        .catch(() => undefined);
    },
    [tCommon.error, tOtp.callingUnavailable],
  );

  const handleDriverProfile = useCallback(() => {
    if (!driver?.id) return;
    navigation.navigate('UserProfileDetail', {
      userId: driver.id,
      isDriver: true,
      canChat: true,
      canCall: Boolean(driver.phoneNumber),
    });
  }, [driver?.id, driver?.phoneNumber, navigation]);

  const handleDriverChat = useCallback(() => {
    if (!driver?.id) return;
    navigation.navigate('ChatDetails', {
      userId: driver.id,
      name: driver.name,
      avatarUri: driver.driverPhotoUrl || driver.avatar,
      rideId: String(rideId),
    });
  }, [driver?.avatar, driver?.driverPhotoUrl, driver?.id, driver?.name, navigation, rideId]);

  const openDialer = useCallback(
    (phone?: string) => {
      if (!phone) return;
      const sanitized = phone.replace(/[^0-9+]/g, '');
      const url = `${Platform.OS === 'ios' ? 'telprompt' : 'tel'}:${sanitized}`;
      Linking.canOpenURL(url)
        .then(supported => {
          if (supported) {
            Linking.openURL(url);
          } else {
            showNotification(
              NotificationType.WARNING,
              tCommon.error,
              tOtp.callingUnavailable,
            );
          }
        })
        .catch(() => undefined);
    },
    [tCommon.error, tOtp.callingUnavailable],
  );

  const handleDriverCall = useCallback(() => {
    openDialer(driver?.phoneNumber);
  }, [driver?.phoneNumber, openDialer]);

  const timelinePoints = useMemo<TimelinePoint[]>(() => {
    const stops = rideData?.stops;
    if (!Array.isArray(stops) || stops.length === 0) return [];

    return stops.map((stop, index) => ({
      description: '',
      time: stop.arrivalTime
        ? new Date(stop.arrivalTime).toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit',
          })
        : '',
      location: stop.stopName || stop.name || '',
      type:
        index === 0
          ? 'pickup'
          : index === stops.length - 1
            ? 'destination'
            : 'stop',
      isHighlighted: index === 0 || index === stops.length - 1,
    }));
  }, [rideData?.stops]);

  return {
    isLoading,
    isRefreshing,
    isDriver,
    isCompleted,
    vehicle,
    driver,
    timelinePoints,
    rideCheckIn,
    handleBack,
    handleRefresh,
    handleChatPress,
    handleCallPress,
    handleDriverProfile,
    handleDriverChat,
    handleDriverCall,
  };
};
