import { type RouteProp, useRoute } from '@react-navigation/native';
import { useCallback, useEffect, useMemo } from 'react';
import { useAppNavigation } from '@/hooks/useAppNavigation';
import { useTranslation } from '@/hooks/useTranslation';
import { type RootStackParamList } from '@/navigation/types';
import { useBookRideStore } from '@/store/useBookRideStore';
import { useRazorpayBooking } from '../6_BookSeatSelection/useRazorpayBooking';
import { useBookingSummaryDetails } from './useBookingSummaryDetails';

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
  } = route.params;

  const { rideRaw, dateLabel, pickup, dropoff, driver } =
    useBookingSummaryDetails(route.params, searchResults);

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
    handleCheckStatus,
    isRecoveryRequired,
    recoveryBookingId,
    quotedPrice,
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
    if (!isBooking) return;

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
  }, [isBooking, navigation]);

  const seatWord =
    selectedSeatIds.length === 1
      ? translate('common.seat')
      : translate('common.seats');

  const seatSummaryText = translate('bookingSummary.seatSummary', {
    count: selectedSeatIds.length,
    seatWord,
    amount: (quotedPrice ?? totalPrice).toFixed(2),
  });

  const handleBack = useCallback(() => {
    if (isBooking) return;
    goBack();
  }, [goBack, isBooking]);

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
    isRecoveryRequired,
    recoveryReference: recoveryBookingId
      ? translate('bookingSummary.recoveryReference', {
          reference: recoveryBookingId,
        })
      : undefined,
    fareUpdated: quotedPrice !== null,
    verificationMessage: translate('notification.paymentVerifying'),
    paymentError,
    errorConfirmLabel: translate('common.done'),
    handleDismissPaymentError: clearPaymentError,
    handleBack,
    handleConfirmAndPay: handleConfirm,
    handleCheckStatus,
  };
};
