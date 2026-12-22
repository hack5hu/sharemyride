import { PaymentCurrency } from '@/constants/enums';
import {
  AnalyticsEvent,
  AnalyticsService,
} from '@/serviceManager/AnalyticsService';
import { type BookingContext } from '@/serviceManager/bookingCheckout';
import {
  savePendingPayment,
  type PendingPayment,
} from '@/serviceManager/paymentRecoveryStore';
import {
  buildCheckoutOptions,
  PaymentService,
  resolveRazorpayKey,
  sanitizeContact,
  type CheckoutResponse,
} from '@/serviceManager/PaymentService';
import { recordPaymentCallback } from './usePaymentCompletion';

interface CheckoutDetails {
  userId: string;
  user?: {
    name?: string;
    phone?: string;
    phoneNumber?: string;
    email?: unknown;
  };
  themeColor: string;
  sourceStopId: number;
  destinationStopId: number;
  translate: (key: string, params?: Record<string, string | number>) => string;
}

export const requestBookingCheckout = (
  rideId: string,
  seatCount: number,
  sourceStopId: number,
  destinationStopId: number,
  totalPrice: number,
) => {
  AnalyticsService.logEvent(AnalyticsEvent.PAYMENT_INITIATED, {
    ride_id: rideId,
    seat_count: seatCount,
    total_price: totalPrice,
  });

  return PaymentService.checkout(rideId, {
    seatCount,
    sourceStopId,
    destinationStopId,
  });
};

export const openBookingCheckout = async (
  response: CheckoutResponse,
  record: PendingPayment,
  context: BookingContext,
  details: CheckoutDetails,
) => {
  const order = response.order;
  if (!order) throw new Error('Missing payment order');
  const holdExpiresAt = order.holdExpiresAt || response.booking?.holdExpiresAt;
  const timeoutSeconds =
    order.checkoutTimeoutSeconds ||
    (holdExpiresAt
      ? Math.floor((new Date(holdExpiresAt).getTime() - Date.now()) / 1000)
      : undefined);
  const {
    translate,
    user,
    themeColor,
    userId,
    sourceStopId,
    destinationStopId,
  } = details;
  const options = buildCheckoutOptions({
    key: resolveRazorpayKey(order.keyId),
    amountInPaise: order.amount,
    currency: order.currency || PaymentCurrency.INR,
    orderId: order.orderId,
    description: translate('selectSeat.paymentDescription', {
      count: context.selectedSeats.size,
      seatWord: translate(
        context.selectedSeats.size === 1 ? 'common.seat' : 'common.seats',
      ),
    }),
    themeColor,
    prefill: {
      name: user?.name,
      contact: sanitizeContact(user?.phoneNumber || user?.phone),
      email: typeof user?.email === 'string' ? user.email : undefined,
    },
    notes: { rideId: context.rideId, bookingId: record.bookingId },
    timeoutSeconds,
  });

  savePendingPayment(userId, record);
  let result;
  try {
    result = await PaymentService.openCheckout(options);
  } catch {
    // A closed checkout can still have an unresolved payment outcome.
    return;
  }
  record.confirmation.paymentId = result.razorpay_payment_id;
  savePendingPayment(userId, record);
  if (result.razorpay_order_id && result.razorpay_signature) {
    await recordPaymentCallback(userId, {
      rideId: context.rideId,
      bookingId: record.bookingId,
      requestedSeatIds: Array.from(context.selectedSeats, Number),
      sourceStopId,
      destinationStopId,
      razorpayOrderId: result.razorpay_order_id,
      razorpayPaymentId: result.razorpay_payment_id,
      razorpaySignature: result.razorpay_signature,
    });
  }
};
