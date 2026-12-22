import { type RouteProp, useRoute } from '@react-navigation/native';
import { useCallback, useEffect, useMemo } from 'react';
import { useAppNavigation } from '@/hooks/useAppNavigation';
import { useTranslation } from '@/hooks/useTranslation';
import { type RootStackParamList } from '@/navigation/types';
import { type RouteStop } from '@/serviceManager/RideService';
import { useBookRideStore } from '@/store/useBookRideStore';
import { formatFullCleanAddress, getShortLocationName } from '@/utils/address';
import { formatDateSafely, formatTimeSafely } from '@/utils/date';
import { useRazorpayBooking } from '../6_BookSeatSelection/useRazorpayBooking';

interface SearchStop extends RouteStop {
  id?: number;
  stopName?: string;
}

interface SearchRide {
  id: string;
  stops?: SearchStop[];
  driverName?: string;
  driverPhotoUrl?: string;
  driverRating?: number;
  verified?: boolean;
  vehicleType?: string;
  duration?: string;
}

export const useBookingSummary = () => {
  const { goBack, navigation } = useAppNavigation();
  const route = useRoute<RouteProp<RootStackParamList, 'BookingSummary'>>();
  const { t: translate, translations } = useTranslation();
  const searchResults = useBookRideStore(state => state.searchResults);

  const {
    rideId,
    sourceStopId,
    destinationStopId,
    selectedSeatIds,
    totalPrice,
    vehicleType = 'CAR_5_SEATER',
    departureDate = '',
    departureTime = '--:--',
    durationLabel: paramDuration,
    pickup: paramPickup,
    dropoff: paramDropoff,
    driver: paramDriver,
  } = route.params;

  const rideRaw = useMemo(
    () => (searchResults as SearchRide[] | null)?.find(r => r.id === rideId),
    [searchResults, rideId],
  );

  const pickupStop = useMemo(() => {
    const stops = rideRaw?.stops || [];

    return stops.find(s => s.id === sourceStopId) || stops[0];
  }, [rideRaw?.stops, sourceStopId]);

  const dropoffStop = useMemo(() => {
    const stops = rideRaw?.stops || [];

    return stops.find(s => s.id === destinationStopId) || stops[stops.length - 1];
  }, [rideRaw?.stops, destinationStopId]);

  const dateLabel = useMemo(() => {
    if (pickupStop?.arrivalTime) {
      return formatDateSafely(
        pickupStop.arrivalTime,
        { weekday: 'long', day: 'numeric', month: 'long' },
        departureDate || 'Today',
        false,
      );
    }

    return departureDate || 'Today';
  }, [departureDate, pickupStop?.arrivalTime]);

  const pickup = useMemo(() => {
    if (paramPickup) return paramPickup;
    const rawAddr = pickupStop?.stopName || pickupStop?.name || 'Pickup';
    const cleanAddr = formatFullCleanAddress(rawAddr);

    return {
      time: pickupStop?.arrivalTime
        ? formatTimeSafely(
            pickupStop.arrivalTime,
            { hour: '2-digit', minute: '2-digit', hour12: false },
            departureTime,
            false,
          )
        : departureTime,
      city: getShortLocationName(cleanAddr || rawAddr),
      address: cleanAddr || rawAddr,
    };
  }, [departureTime, paramPickup, pickupStop]);

  const dropoff = useMemo(() => {
    if (paramDropoff) return paramDropoff;
    const rawAddr = dropoffStop?.stopName || dropoffStop?.name || 'Dropoff';
    const cleanAddr = formatFullCleanAddress(rawAddr);

    return {
      time: dropoffStop?.arrivalTime
        ? formatTimeSafely(
            dropoffStop.arrivalTime,
            { hour: '2-digit', minute: '2-digit', hour12: false },
            '--:--',
            false,
          )
        : '--:--',
      city: getShortLocationName(cleanAddr || rawAddr),
      address: cleanAddr || rawAddr,
    };
  }, [dropoffStop, paramDropoff]);

  const driver = useMemo(
    () =>
      paramDriver || {
        name: rideRaw?.driverName || 'Host',
        avatar:
          rideRaw?.driverPhotoUrl ||
          `https://ui-avatars.com/api/?name=${rideRaw?.driverName || 'H'}`,
        rating:
          rideRaw?.driverRating && rideRaw.driverRating > 0
            ? rideRaw.driverRating
            : 5.0,
        isVerified: Boolean(rideRaw?.verified ?? true),
      },
    [paramDriver, rideRaw],
  );

  const selectedSeatsSet = useMemo(
    () => new Set<string | number>(selectedSeatIds),
    [selectedSeatIds],
  );

  const {
    isBooking,
    isVerifying,
    paymentError,
    clearPaymentError,
    handleConfirm,
  } = useRazorpayBooking({
    rideId,
    sourceStopId,
    destinationStopId,
    selectedSeats: selectedSeatsSet,
    totalPrice,
    departureTime,
    departureDate,
    vehicleType,
  });

  useEffect(() => {
    if (!isVerifying) return;

    return navigation.addListener('beforeRemove', event => {
      const action = event.data.action;
      const payload = 'payload' in action ? action.payload : undefined;
      const destination =
        payload && typeof payload === 'object' && 'name' in payload
          ? payload.name
          : undefined;

      if (action.type === 'REPLACE' && destination === 'BookingConfirmed') {
        return;
      }

      event.preventDefault();
    });
  }, [isVerifying, navigation]);

  const seatWord =
    selectedSeatIds.length === 1
      ? translate('common.seat')
      : translate('common.seats');

  const seatSummaryText = translate('bookingSummary.seatSummary', {
    count: selectedSeatIds.length,
    seatWord,
    amount: totalPrice.toFixed(2),
  });

  const handleBack = useCallback(() => {
    if (isVerifying) return;
    goBack();
  }, [goBack, isVerifying]);

  return {
    t: translations.bookingSummary,
    seatSummaryText,
    dateLabel,
    durationLabel: paramDuration || rideRaw?.duration,
    pickup,
    dropoff,
    driver,
    isBooking,
    isVerifying,
    verificationMessage: translate('notification.paymentVerifying'),
    paymentError,
    errorConfirmLabel: translate('common.done'),
    handleDismissPaymentError: clearPaymentError,
    handleBack,
    handleConfirmAndPay: handleConfirm,
  };
};
