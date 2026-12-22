import {
  useRoute,
  type RouteProp,
  useFocusEffect,
} from '@react-navigation/native';
import { useCallback, useEffect, useMemo } from 'react';
import { Share, BackHandler } from 'react-native';
import { useLocale } from '@/constants/localization';
import { useAppNavigation } from '@/hooks/useAppNavigation';
import { type RootStackParamList } from '@/navigation/types';
import { type RouteStop } from '@/serviceManager/RideService';
import { useBookRideStore } from '@/store/useBookRideStore';
import { formatTimeSafely } from '@/utils/date';

export const useBookingConfirmed = () => {
  const { reset, setOptions } = useAppNavigation();

  useEffect(() => {
    setOptions({ headerLeft: () => null, gestureEnabled: false });
  }, [setOptions]);
  const route = useRoute<RouteProp<RootStackParamList, 'BookingConfirmed'>>();
  const { bookingConfirmed: t, common } = useLocale();
  const searchResults = useBookRideStore(state => state.searchResults);

  // Prevent hardware back button on Android
  useFocusEffect(
    useCallback(() => {
      const onBackPress = () => {
        // Return true to stop default back behavior
        return true;
      };

      const subscription = BackHandler.addEventListener(
        'hardwareBackPress',
        onBackPress,
      );

      return () => subscription.remove();
    }, []),
  );

  const rideId = route.params?.rideId;
  const bookedSeats = route.params?.bookedSeats;

  const rideRaw = useMemo(
    () =>
      searchResults?.find(
        (r: {
          id: string;
          stops?: RouteStop[];
          driverName?: string;
          driverPhotoUrl?: string;
          driverRating?: number;
          vehicleType?: string;
          vehicleRegistration?: string;
        }) => r.id === rideId,
      ),
    [searchResults, rideId],
  );

  const rideData = useMemo(() => {
    const firstStop = rideRaw?.stops?.[0];
    const pickupTime =
      route.params?.pickupTime ||
      formatTimeSafely(
        firstStop?.arrivalTime,
        {
          hour: 'numeric',
          minute: '2-digit',
          hour12: true,
        },
        'TBD',
        false,
      );

    const vehicleType = route.params?.vehicleType || rideRaw?.vehicleType;
    const departureDate =
      route.params?.departureDate ||
      (firstStop?.arrivalTime
        ? new Date(firstStop.arrivalTime).toLocaleDateString('en-IN', {
            day: 'numeric',
            month: 'short',
          })
        : '');

    const seatsList = bookedSeats || [];
    const seatCount = seatsList.length > 0 ? seatsList.length : 1;
    const formattedSeats = `${seatCount} ${
      seatCount === 1 ? common.seat : common.seats
    }`;

    return {
      driver: {
        name: rideRaw?.driverName || t.driverLabel,
        rating: rideRaw?.driverRating > 0 ? rideRaw.driverRating : undefined,
        avatar: rideRaw?.driverPhotoUrl || '',
        car:
          vehicleType
            ?.replace('CAR_', '')
            .replace('_', '-')
            .toLowerCase()
            .replace(/\b\w/g, (c: string) => c.toUpperCase()) || '',
        plate: rideRaw?.vehicleRegistration || '...',
      },
      pickupTime,
      arrivalInMins: 12, // Still mock or calculate if possible
      seatNumber: formattedSeats,
      seatPreference: t.confirmedStatusLabel,
      departureDate,
      paidAmount: route.params?.paidAmount,
      paymentId: route.params?.paymentId,
    };
  }, [rideRaw, bookedSeats, route.params, t, common]);

  const handleGoToMyRides = useCallback(() => {
    reset({
      index: 0,
      routes: [{ name: 'MyRides' }],
    });
  }, [reset]);

  const handleShareDetails = useCallback(async () => {
    try {
      await Share.share({
        message: `My ride with ${rideData.driver.name} is confirmed for ${rideData.pickupTime}. Plate: ${rideData.driver.plate}`,
      });
    } catch (error) {
      console.error('Error sharing details:', error);
    }
  }, [rideData]);

  const handleMenuPress = useCallback(() => {
    // Placeholder for menu toggle
  }, []);

  return {
    t,
    rideData,
    handleGoToMyRides,
    handleShareDetails,
    handleMenuPress,
  };
};
