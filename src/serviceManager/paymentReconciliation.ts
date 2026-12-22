import { BookingPaymentStatus, PaymentStatus } from '@/constants/enums';
import {
  AnalyticsEvent,
  AnalyticsService,
} from '@/serviceManager/AnalyticsService';
import {
  clearPaymentVerification,
  getPaymentVerification,
  type PendingPayment,
} from '@/serviceManager/paymentRecoveryStore';
import {
  PaymentService,
  type PaymentStatusResponse,
} from '@/serviceManager/PaymentService';

export enum PaymentOutcome {
  CONFIRMED = 'CONFIRMED',
  CLOSED = 'CLOSED',
  PENDING = 'PENDING',
}

const MAX_ATTEMPTS = 5;
const INTERVAL_MS = 5000;

export const getPaymentOutcome = (
  status: PaymentStatusResponse,
  paymentRequired = true,
  checkoutReportedSuccess = false,
): PaymentOutcome => {
  if (
    !paymentRequired &&
    status.bookingStatus === BookingPaymentStatus.CONFIRMED
  ) {
    return PaymentOutcome.CONFIRMED;
  }
  if (
    !paymentRequired &&
    !status.paid &&
    (status.bookingStatus === BookingPaymentStatus.CANCELLED ||
      status.bookingStatus === BookingPaymentStatus.REJECTED)
  ) {
    return PaymentOutcome.CLOSED;
  }
  if (
    status.paid &&
    status.paymentStatus === PaymentStatus.PAID &&
    status.bookingStatus === BookingPaymentStatus.CONFIRMED
  ) {
    return PaymentOutcome.CONFIRMED;
  }
  if (
    !status.paid &&
    !checkoutReportedSuccess &&
    (status.bookingStatus === BookingPaymentStatus.CANCELLED ||
      status.bookingStatus === BookingPaymentStatus.REJECTED) &&
    (status.paymentStatus === PaymentStatus.FAILED ||
      status.paymentStatus === PaymentStatus.CANCELLED)
  ) {
    return PaymentOutcome.CLOSED;
  }

  return PaymentOutcome.PENDING;
};

export const reconcilePayment = async (
  userId: string,
  pending: PendingPayment,
  attempts = MAX_ATTEMPTS,
): Promise<PaymentStatusResponse | null> => {
  // Retry the checkout callback submission after an interrupted connection.
  try {
    const verification = await getPaymentVerification(userId);
    if (verification?.bookingId === pending.bookingId) {
      const result = await PaymentService.verifyPayment(verification);
      if (result.verified || result.success) {
        await clearPaymentVerification(userId);
      }
    }
  } catch {
    // The status endpoint may already have the final result.
  }

  let latest: PaymentStatusResponse | null = null;
  for (let attempt = 0; attempt < attempts; attempt += 1) {
    try {
      latest = await PaymentService.getPaymentStatus(pending.bookingId);
    } catch {
      return latest;
    }
    if (latest.bookingId !== pending.bookingId) return null;
    if (
      getPaymentOutcome(
        latest,
        pending.paymentRequired,
        Boolean(pending.confirmation.paymentId),
      ) !== PaymentOutcome.PENDING
    ) {
      return latest;
    }
    if (attempt + 1 < attempts) {
      await new Promise<void>(resolve => {
        setTimeout(resolve, INTERVAL_MS);
      });
    }
  }

  return latest;
};

export const getRecoveredConfirmation = (
  pending: PendingPayment,
  status: PaymentStatusResponse,
) => ({
  ...pending.confirmation,
  bookingId: status.bookingId,
  paymentId: status.paymentId || pending.confirmation.paymentId,
  // Status amounts and order amounts are expressed in paise.
  paidAmount: !pending.paymentRequired
    ? undefined
    : typeof status.amount === 'number' && status.amount > 0
    ? status.amount / 100
    : pending.quotedAmount,
});

export const logConfirmedPayment = (
  pending: PendingPayment,
  status: PaymentStatusResponse,
) => {
  const confirmation = getRecoveredConfirmation(pending, status);
  if (pending.paymentRequired) {
    AnalyticsService.logEvent(AnalyticsEvent.PAYMENT_SUCCESS, {
      ride_id: confirmation.rideId,
      payment_id: confirmation.paymentId,
      total_price: confirmation.paidAmount,
    });
  }
  AnalyticsService.logEvent(AnalyticsEvent.RIDE_BOOKED, {
    ride_id: confirmation.rideId,
  });
};
