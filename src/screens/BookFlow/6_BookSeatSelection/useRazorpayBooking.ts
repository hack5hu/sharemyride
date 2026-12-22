import { useCallback, useRef, useState } from 'react';
import { useTheme } from 'styled-components/native';
import { showNotification } from '@/components/organisms/GlobalNotification/GlobalNotification';
import { NotificationType, PaymentStatus } from '@/constants/enums';
import { useAppNavigation } from '@/hooks/useAppNavigation';
import { useTranslation } from '@/hooks/useTranslation';
import {
  AnalyticsEvent,
  AnalyticsService,
} from '@/serviceManager/AnalyticsService';
import {
  createPendingPayment,
  isCheckoutExpired,
  isFreeBookingConfirmed,
  type BookingRequest,
} from '@/serviceManager/bookingCheckout';
import { PaymentOutcome } from '@/serviceManager/paymentReconciliation';
import {
  finishPaymentFlow,
  getPendingPayment,
  savePendingPayment,
  startPaymentFlow,
} from '@/serviceManager/paymentRecoveryStore';
import { type CheckoutResponse } from '@/serviceManager/PaymentService';
import { useAuthStore } from '@/store/useAuthStore';
import { handleBookingPaymentError } from './bookingPaymentError';
import {
  openBookingCheckout,
  requestBookingCheckout,
} from './openBookingCheckout';
import { usePaymentRecoveryState } from './usePaymentRecoveryState';

export const useRazorpayBooking = (params: BookingRequest) => {
  const { rideId, sourceStopId, destinationStopId, selectedSeats, totalPrice } =
    params;
  const theme = useTheme();
  const user = useAuthStore(state => state.user);
  const userId = user?.userId || user?.id;
  const { replace } = useAppNavigation();
  const { t } = useTranslation();
  const {
    paymentStatus,
    setPaymentStatus,
    paymentError,
    reportError,
    clearPaymentError,
    pending,
    setPending,
    complete,
    handleCheckStatus,
  } = usePaymentRecoveryState(userId, replace, t);
  const [quotedPrice, setQuotedPrice] = useState<number | null>(null);
  const prepared = useRef<CheckoutResponse | null>(null);

  const handleConfirm = useCallback(async () => {
    if (!selectedSeats.size || pending || !startPaymentFlow()) return;
    try {
      if (
        !userId ||
        sourceStopId == null ||
        destinationStopId == null ||
        !Number.isFinite(totalPrice) ||
        totalPrice <= 0
      ) {
        reportError(
          t('notification.defaultErrorTitle'),
          t('notification.invalidPaymentAmount'),
        );

        return;
      }
      const existing = getPendingPayment(userId);
      if (existing) {
        setPending(existing);

        return;
      }
      setPaymentStatus(PaymentStatus.CREATING_ORDER);
      let response = prepared.current;
      prepared.current = null;
      const reusedQuote = Boolean(response);
      if (!response) {
        response = await requestBookingCheckout(
          rideId,
          selectedSeats.size,
          sourceStopId,
          destinationStopId,
          totalPrice,
        );
      }
      const currentUser = useAuthStore.getState().user;
      if ((currentUser?.userId || currentUser?.id) !== userId) return;
      const record = createPendingPayment(response, params);
      if (!record) {
        reportError(
          t('notification.defaultErrorTitle'),
          t('bookingSummary.checkoutUnavailable'),
        );

        return;
      }
      if (isFreeBookingConfirmed(response)) {
        replace('BookingConfirmed', record.confirmation);
        AnalyticsService.logEvent(AnalyticsEvent.RIDE_BOOKED, {
          ride_id: rideId,
        });

        return;
      }
      if (!record.paymentRequired) {
        savePendingPayment(userId, record);
        setPending(record);
        await complete(userId, record);

        return;
      }
      if (isCheckoutExpired(response)) {
        setQuotedPrice(null);
        reportError(
          t('notification.paymentTimeoutTitle'),
          t('notification.paymentTimeoutMessage'),
        );

        return;
      }
      if (!reusedQuote && record.quotedAmount !== (quotedPrice ?? totalPrice)) {
        prepared.current = response;
        setQuotedPrice(record.quotedAmount);

        return;
      }
      setPaymentStatus(PaymentStatus.CHECKOUT_OPEN);
      await openBookingCheckout(response, record, params, {
        userId,
        user,
        themeColor: theme.colors.primary,
        sourceStopId,
        destinationStopId,
        translate: t,
      });
      setPaymentStatus(PaymentStatus.VERIFYING);
      const outcome = await complete(userId, record);
      if (outcome === PaymentOutcome.CLOSED) {
        showNotification(
          NotificationType.INFO,
          t('notification.paymentFailedTitle'),
          t('bookingSummary.paymentClosed'),
        );
      }
    } catch (error) {
      handleBookingPaymentError(
        error,
        rideId,
        t,
        setPaymentStatus,
        reportError,
      );
    } finally {
      setPaymentStatus(PaymentStatus.IDLE);
      finishPaymentFlow();
    }
  }, [
    selectedSeats,
    pending,
    userId,
    sourceStopId,
    destinationStopId,
    totalPrice,
    quotedPrice,
    reportError,
    t,
    rideId,
    params,
    replace,
    complete,
    theme.colors.primary,
    user,
    setPaymentStatus,
    setPending,
  ]);

  return {
    isBooking: paymentStatus !== PaymentStatus.IDLE,
    isVerifying: paymentStatus === PaymentStatus.VERIFYING,
    paymentError,
    clearPaymentError,
    handleConfirm,
    handleCheckStatus,
    isRecoveryRequired: Boolean(pending),
    recoveryBookingId: pending?.bookingId,
    quotedPrice,
  };
};
