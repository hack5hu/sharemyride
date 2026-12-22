import '../testSupport/paymentTestSetup';
import { BookingPaymentStatus, PaymentStatus } from '@/constants/enums';
import {
  getPaymentOutcome,
  getRecoveredConfirmation,
  PaymentOutcome,
  reconcilePayment,
} from '@/serviceManager/paymentReconciliation';
import {
  clearPendingPayment,
  getPaymentVerification,
  savePaymentVerification,
  type PendingPayment,
} from '@/serviceManager/paymentRecoveryStore';
import { PaymentService } from '@/serviceManager/PaymentService';

const pending: PendingPayment = {
  bookingId: 'booking-1',
  paymentRequired: true,
  quotedAmount: 500,
  confirmation: { rideId: 'ride-1', paymentId: 'payment-1' },
};
const status = {
  bookingId: 'booking-1',
  bookingStatus: BookingPaymentStatus.CONFIRMED,
  paymentStatus: PaymentStatus.PAID,
  paid: true,
  amount: 60000,
};

beforeEach(async () => {
  await clearPendingPayment('user-1');
  jest.resetAllMocks();
});

it('keeps a reported checkout success pending when the backend reports failure', () => {
  expect(
    getPaymentOutcome(
      {
        ...status,
        paid: false,
        paymentStatus: PaymentStatus.FAILED,
        bookingStatus: 'HELD',
      },
      true,
      true,
    ),
  ).toBe(PaymentOutcome.PENDING);
});

it('requires a confirmed booking even when payment is paid', () => {
  expect(getPaymentOutcome({ ...status, bookingStatus: 'HELD' })).toBe(
    PaymentOutcome.PENDING,
  );
});

it('uses the reported amount for the receipt', () => {
  expect(getRecoveredConfirmation(pending, status).paidAmount).toBe(600);
});

it('retries a saved callback after a connection failure', async () => {
  await savePaymentVerification('user-1', {
    rideId: 'ride-1',
    bookingId: 'booking-1',
    requestedSeatIds: [2],
    sourceStopId: 1,
    destinationStopId: 2,
    razorpayOrderId: 'order-1',
    razorpayPaymentId: 'payment-1',
    razorpaySignature: 'signature-1',
  });
  jest.mocked(PaymentService.getPaymentStatus).mockResolvedValue(status);
  jest
    .mocked(PaymentService.verifyPayment)
    .mockRejectedValueOnce(new Error('Offline'));
  await reconcilePayment('user-1', pending, 1);
  expect(await getPaymentVerification('user-1')).not.toBeNull();

  jest
    .mocked(PaymentService.verifyPayment)
    .mockResolvedValueOnce({ verified: true });
  await reconcilePayment('user-1', pending, 1);
  expect(PaymentService.verifyPayment).toHaveBeenCalledTimes(2);
  expect(await getPaymentVerification('user-1')).toBeNull();
});

it('ignores a status response for a different booking', async () => {
  jest
    .mocked(PaymentService.getPaymentStatus)
    .mockResolvedValue({ ...status, bookingId: 'other' });
  expect(await reconcilePayment('user-1', pending, 1)).toBeNull();
});

it('resolves a free booking only after explicit booking confirmation', () => {
  expect(
    getPaymentOutcome({ ...status, paid: false, bookingStatus: 'HELD' }, false),
  ).toBe(PaymentOutcome.PENDING);
  expect(getPaymentOutcome({ ...status, paid: false }, false)).toBe(
    PaymentOutcome.CONFIRMED,
  );
});
