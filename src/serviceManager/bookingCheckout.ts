import { BookingPaymentStatus, PaymentCurrency } from '@/constants/enums';
import { type PendingPayment } from '@/serviceManager/paymentRecoveryStore';
import { type CheckoutResponse } from '@/serviceManager/PaymentService';

export interface BookingContext {
  rideId: string;
  selectedSeats: Set<string | number>;
  departureTime: string;
  departureDate: string;
  vehicleType: string;
}

export interface BookingRequest extends BookingContext {
  sourceStopId?: number;
  destinationStopId?: number;
  totalPrice: number;
}

export const createPendingPayment = (
  response: CheckoutResponse,
  context: BookingContext,
): PendingPayment | null => {
  const bookingId = response.booking?.bookingId || response.order?.bookingId;
  if (!bookingId) return null;

  const paymentRequired = response.paymentRequired !== false;
  const amount = response.order?.amount;
  if (
    paymentRequired &&
    (!response.order?.orderId ||
      typeof amount !== 'number' ||
      !Number.isSafeInteger(amount) ||
      amount <= 0 ||
      (response.order.currency &&
        response.order.currency !== PaymentCurrency.INR))
  ) {
    return null;
  }

  const quotedAmount = paymentRequired && amount ? amount / 100 : 0;

  return {
    bookingId,
    quotedAmount,
    paymentRequired,
    confirmation: {
      rideId: context.rideId,
      bookedSeats:
        response.booking?.allocatedSeats ||
        Array.from(context.selectedSeats, String),
      pickupTime: context.departureTime,
      vehicleType: context.vehicleType,
      departureDate: context.departureDate,
      bookingId,
    },
  };
};

export const isFreeBookingConfirmed = (response: CheckoutResponse) =>
  response.paymentRequired === false &&
  response.booking?.status === BookingPaymentStatus.CONFIRMED &&
  Boolean(response.booking.bookingId);

export const isCheckoutExpired = (response: CheckoutResponse) => {
  const expiresAt =
    response.order?.holdExpiresAt || response.booking?.holdExpiresAt;

  return Boolean(expiresAt && new Date(expiresAt).getTime() <= Date.now());
};
