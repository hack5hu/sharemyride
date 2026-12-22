import { useCallback, useState } from 'react';
import { useTheme } from 'styled-components/native';
import { showNotification } from '@/components/organisms/GlobalNotification/GlobalNotification';
import {
  NotificationType,
  PaymentCurrency,
  PaymentStatus,
} from '@/constants/enums';
import { useAppNavigation } from '@/hooks/useAppNavigation';
import { useTranslation } from '@/hooks/useTranslation';
import {
  AnalyticsEvent,
  AnalyticsService,
} from '@/serviceManager/AnalyticsService';
import {
  PaymentService,
  type PaymentStatusResponse,
  buildCheckoutOptions,
  resolveRazorpayKey,
  sanitizeContact,
  toPaise,
} from '@/serviceManager/PaymentService';
import { useAuthStore } from '@/store/useAuthStore';
import {
  handleBookingPaymentError,
  PaymentVerificationError,
} from './bookingPaymentError';

interface UseRazorpayBookingParams {
  rideId: string;
  sourceStopId?: number;
  destinationStopId?: number;
  selectedSeats: Set<string | number>;
  totalPrice: number;
  departureTime: string;
  departureDate: string;
  vehicleType: string;
}

const STATUS_POLL_MAX_ATTEMPTS = 5;
const STATUS_POLL_INTERVAL_MS = 5000;

const waitMs = (ms: number): Promise<void> =>
  new Promise(resolve => {
    setTimeout(resolve, ms);
  });

const pollPaymentStatus = async (
  bookingId: string | number,
): Promise<PaymentStatusResponse> => {
  let latest: PaymentStatusResponse | undefined;

  for (let attempt = 1; attempt <= STATUS_POLL_MAX_ATTEMPTS; attempt += 1) {
    latest = await PaymentService.getPaymentStatus(bookingId);

    if (latest.paid && latest.paymentStatus === PaymentStatus.PAID) {
      return latest;
    }

    if (
      latest.paymentStatus === PaymentStatus.FAILED ||
      latest.paymentStatus === PaymentStatus.CANCELLED
    ) {
      return latest;
    }

    if (attempt < STATUS_POLL_MAX_ATTEMPTS) {
      await waitMs(STATUS_POLL_INTERVAL_MS);
    }
  }

  return latest as PaymentStatusResponse;
};

export const useRazorpayBooking = ({
  rideId,
  sourceStopId,
  destinationStopId,
  selectedSeats,
  totalPrice,
  departureTime,
  departureDate,
  vehicleType,
}: UseRazorpayBookingParams) => {
  const theme = useTheme();
  const user = useAuthStore(state => state.user);
  const { replace } = useAppNavigation();
  const { t } = useTranslation();
  const [paymentStatus, setPaymentStatus] = useState<PaymentStatus>(
    PaymentStatus.IDLE,
  );
  const [paymentError, setPaymentError] = useState<{
    title: string;
    message: string;
  } | null>(null);

  const clearPaymentError = useCallback(() => {
    setPaymentError(null);
  }, []);

  const isBooking = paymentStatus !== PaymentStatus.IDLE;

  const handleConfirm = useCallback(async () => {
    if (selectedSeats.size === 0 || isBooking) return;
    if (totalPrice <= 0) {
      showNotification(
        NotificationType.ERROR,
        t('notification.defaultErrorTitle'),
        t('notification.invalidPaymentAmount'),
      );

      return;
    }

    const resolvedSourceStopId = Number(sourceStopId);
    const resolvedDestStopId = Number(destinationStopId);

    setPaymentStatus(PaymentStatus.CREATING_ORDER);
    AnalyticsService.logEvent(AnalyticsEvent.PAYMENT_INITIATED, {
      ride_id: rideId,
      seat_count: selectedSeats.size,
      total_price: totalPrice,
    });

    try {
      const checkoutRes = await PaymentService.checkout(rideId, {
        seatCount: selectedSeats.size,
        sourceStopId: resolvedSourceStopId,
        destinationStopId: resolvedDestStopId,
      });

      const booking = checkoutRes.booking;
      const order = checkoutRes.order;
      const allocatedSeats =
        booking?.allocatedSeats || Array.from(selectedSeats).map(String);

      if (checkoutRes.paymentRequired === false || !order) {
        replace('BookingConfirmed', {
          rideId,
          bookedSeats: allocatedSeats,
          pickupTime: departureTime,
          vehicleType,
          departureDate,
          bookingId: booking?.bookingId,
        });
        AnalyticsService.logEvent(AnalyticsEvent.RIDE_BOOKED, {
          ride_id: rideId,
          seat_count: selectedSeats.size,
          total_price: totalPrice,
        });

        return;
      }

      const key = resolveRazorpayKey(order.keyId);
      const orderId = order.orderId;
      const amountInPaise =
        order.amount && order.amount >= 100
          ? Math.round(order.amount)
          : toPaise(totalPrice);
      const seatWord =
        selectedSeats.size === 1 ? t('common.seat') : t('common.seats');

      const holdExpiresAt = order.holdExpiresAt || booking?.holdExpiresAt;
      const derivedTimeout = holdExpiresAt
        ? Math.floor((new Date(holdExpiresAt).getTime() - Date.now()) / 1000)
        : undefined;
      const timeoutSeconds =
        typeof order.checkoutTimeoutSeconds === 'number' &&
        order.checkoutTimeoutSeconds > 0
          ? order.checkoutTimeoutSeconds
          : derivedTimeout;

      const options = buildCheckoutOptions({
        key,
        amountInPaise,
        currency: order.currency || PaymentCurrency.INR,
        orderId,
        description: t('selectSeat.paymentDescription', {
          count: selectedSeats.size,
          seatWord,
        }),
        themeColor: theme.colors.primary,
        prefill: {
          name: user?.name,
          contact: sanitizeContact(user?.phoneNumber || user?.phone),
          email: typeof user?.email === 'string' ? user.email : undefined,
        },
        notes: {
          rideId,
          bookingId: booking?.bookingId || order.bookingId || '',
        },
        timeoutSeconds,
      });

      setPaymentStatus(PaymentStatus.CHECKOUT_OPEN);
      const paymentResult = await PaymentService.openCheckout(options);

      const resolvedBookingId = booking?.bookingId ?? order.bookingId;
      setPaymentStatus(PaymentStatus.VERIFYING);

      let statusRes: PaymentStatusResponse;
      try {
        if (!resolvedBookingId) {
          throw new Error('Missing booking ID for payment status check');
        }

        statusRes = await pollPaymentStatus(resolvedBookingId);
        if (!statusRes.paid || statusRes.paymentStatus !== PaymentStatus.PAID) {
          throw new Error(
            statusRes.message || 'Payment verification pending or failed',
          );
        }
      } catch (verificationError) {
        throw new PaymentVerificationError(
          paymentResult.razorpay_payment_id,
          verificationError,
        );
      }

      replace('BookingConfirmed', {
        rideId,
        bookedSeats: allocatedSeats,
        pickupTime: departureTime,
        vehicleType,
        departureDate,
        paymentId: statusRes.paymentId || paymentResult.razorpay_payment_id,
        bookingId: statusRes.bookingId || resolvedBookingId,
        paidAmount: totalPrice,
      });

      AnalyticsService.logEvent(AnalyticsEvent.PAYMENT_SUCCESS, {
        ride_id: rideId,
        payment_id: statusRes.paymentId || paymentResult.razorpay_payment_id,
        total_price: totalPrice,
      });
      AnalyticsService.logEvent(AnalyticsEvent.RIDE_BOOKED, {
        ride_id: rideId,
        seat_count: selectedSeats.size,
        total_price: totalPrice,
      });
    } catch (error) {
      handleBookingPaymentError(
        error,
        rideId,
        t,
        setPaymentStatus,
        (title, message) => setPaymentError({ title, message }),
      );
    } finally {
      setPaymentStatus(PaymentStatus.IDLE);
    }
  }, [
    departureDate,
    departureTime,
    destinationStopId,
    isBooking,
    replace,
    rideId,
    selectedSeats,
    sourceStopId,
    t,
    theme.colors.primary,
    totalPrice,
    user?.email,
    user?.name,
    user?.phone,
    user?.phoneNumber,
    vehicleType,
  ]);

  return {
    paymentStatus,
    isBooking,
    isVerifying: paymentStatus === PaymentStatus.VERIFYING,
    paymentError,
    clearPaymentError,
    handleConfirm,
  };
};
