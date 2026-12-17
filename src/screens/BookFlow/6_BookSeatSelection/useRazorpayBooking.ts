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
  buildCheckoutOptions,
  resolveRazorpayKey,
  sanitizeContact,
  toPaise,
} from '@/serviceManager/PaymentService';
import { useAuthStore } from '@/store/useAuthStore';
import {
  PaymentVerificationError,
  handleBookingPaymentError,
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
  const { navigate } = useAppNavigation();
  const { t } = useTranslation();
  const [paymentStatus, setPaymentStatus] = useState<PaymentStatus>(
    PaymentStatus.IDLE,
  );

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

    const requestedSeatIds = Array.from(selectedSeats).map(Number);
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
        AnalyticsService.logEvent(AnalyticsEvent.RIDE_BOOKED, {
          ride_id: rideId,
          seat_count: selectedSeats.size,
          total_price: totalPrice,
        });
        navigate('BookingConfirmed', {
          rideId,
          bookedSeats: allocatedSeats,
          pickupTime: departureTime,
          vehicleType,
          departureDate,
          bookingId: booking?.bookingId,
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
      });

      setPaymentStatus(PaymentStatus.CHECKOUT_OPEN);
      const paymentResult = await PaymentService.openCheckout(options);

      setPaymentStatus(PaymentStatus.VERIFYING);
      let verifyResult;
      try {
        verifyResult = await PaymentService.verifyPayment({
          rideId,
          requestedSeatIds,
          sourceStopId: resolvedSourceStopId,
          destinationStopId: resolvedDestStopId,
          razorpayOrderId: paymentResult.razorpay_order_id || orderId || '',
          razorpayPaymentId: paymentResult.razorpay_payment_id,
          razorpaySignature: paymentResult.razorpay_signature || '',
          bookingId: booking?.bookingId ?? order.bookingId,
        });
      } catch (verifyError) {
        throw new PaymentVerificationError(
          paymentResult.razorpay_payment_id,
          verifyError,
        );
      }

      setPaymentStatus(PaymentStatus.PAID);
      AnalyticsService.logEvent(AnalyticsEvent.PAYMENT_SUCCESS, {
        ride_id: rideId,
        payment_id: paymentResult.razorpay_payment_id,
        total_price: totalPrice,
      });
      AnalyticsService.logEvent(AnalyticsEvent.RIDE_BOOKED, {
        ride_id: rideId,
        seat_count: selectedSeats.size,
        total_price: totalPrice,
      });

      navigate('BookingConfirmed', {
        rideId,
        bookedSeats: allocatedSeats,
        pickupTime: departureTime,
        vehicleType,
        departureDate,
        paymentId: paymentResult.razorpay_payment_id,
        bookingId:
          verifyResult?.bookingId ?? booking?.bookingId ?? order.bookingId,
      });
    } catch (error) {
      handleBookingPaymentError(error, rideId, t, setPaymentStatus);
    } finally {
      setPaymentStatus(PaymentStatus.IDLE);
    }
  }, [
    departureDate,
    departureTime,
    destinationStopId,
    isBooking,
    navigate,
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
    handleConfirm,
  };
};
