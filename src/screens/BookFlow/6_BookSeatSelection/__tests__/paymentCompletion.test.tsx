import { mockReplace } from '../testSupport/paymentTestSetup';
import { act } from 'react-test-renderer';
import { BookingPaymentStatus, PaymentStatus } from '@/constants/enums';
import {
  clearPendingPayment,
  getPendingPayment,
} from '@/serviceManager/paymentRecoveryStore';
import { PaymentService } from '@/serviceManager/PaymentService';
import { renderBooking } from '../testSupport/paymentCompletionHarness';

const order = { orderId: 'order-1', amount: 50000, currency: 'INR' };
const booking = { bookingId: 'booking-1', rideId: 'ride-42', status: 'HELD' };
const pending = {
  bookingId: 'booking-1',
  bookingStatus: 'HELD',
  paid: false,
  paymentStatus: 'PENDING',
};
const paid = {
  ...pending,
  bookingStatus: BookingPaymentStatus.CONFIRMED,
  paid: true,
  paymentStatus: PaymentStatus.PAID,
  amount: 50000,
};

beforeEach(async () => {
  await clearPendingPayment('user-1');
  jest.resetAllMocks();
  jest.useFakeTimers();
  jest
    .mocked(PaymentService.checkout)
    .mockResolvedValue({ paymentRequired: true, booking, order });
  jest.mocked(PaymentService.openCheckout).mockResolvedValue({
    razorpay_payment_id: 'payment-1',
    razorpay_order_id: 'order-1',
    razorpay_signature: 'signature-1',
  });
  jest
    .mocked(PaymentService.verifyPayment)
    .mockResolvedValue({ verified: true });
  jest.mocked(PaymentService.getPaymentStatus).mockResolvedValue(paid);
});

afterEach(() => {
  jest.useRealTimers();
});

const confirm = async (hook: Awaited<ReturnType<typeof renderBooking>>) => {
  await act(async () => {
    const completion = hook().handleConfirm();
    await jest.runAllTimersAsync();
    await completion;
  });
};

it('waits for both payment and booking confirmation', async () => {
  jest
    .mocked(PaymentService.getPaymentStatus)
    .mockResolvedValueOnce(pending)
    .mockResolvedValueOnce({ ...paid, bookingStatus: 'HELD' })
    .mockResolvedValueOnce(paid);
  const hook = await renderBooking();
  await confirm(hook);

  expect(PaymentService.getPaymentStatus).toHaveBeenCalledTimes(3);
  expect(mockReplace).toHaveBeenCalledTimes(1);
  expect(mockReplace).toHaveBeenCalledWith(
    'BookingConfirmed',
    expect.objectContaining({ paidAmount: 500 }),
  );
});

it('recovers after polling stops and the screen is reopened', async () => {
  jest.mocked(PaymentService.getPaymentStatus).mockResolvedValue(pending);
  const hook = await renderBooking();
  await confirm(hook);

  expect(PaymentService.getPaymentStatus).toHaveBeenCalledTimes(5);
  expect(mockReplace).not.toHaveBeenCalled();
  expect(getPendingPayment('user-1')?.bookingId).toBe('booking-1');
  const reopened = await renderBooking();
  expect(reopened().isRecoveryRequired).toBe(true);
  await act(async () => {
    await reopened().handleConfirm();
  });
  expect(PaymentService.checkout).toHaveBeenCalledTimes(1);

  jest.mocked(PaymentService.getPaymentStatus).mockResolvedValue(paid);
  await act(async () => {
    await reopened().handleCheckStatus();
  });
  expect(mockReplace).toHaveBeenCalledTimes(1);
  expect(getPendingPayment('user-1')).toBeNull();
});

it('retains the reference when status requests fail after checkout', async () => {
  jest
    .mocked(PaymentService.getPaymentStatus)
    .mockRejectedValue(new Error('Offline'));
  const hook = await renderBooking();
  await confirm(hook);

  expect(mockReplace).not.toHaveBeenCalled();
  expect(hook().isRecoveryRequired).toBe(true);
  expect(getPendingPayment('user-1')?.confirmation.paymentId).toBe('payment-1');
});

it.each([PaymentStatus.FAILED, PaymentStatus.CANCELLED])(
  'allows retry after the backend reports %s without payment',
  async paymentStatus => {
    jest.mocked(PaymentService.openCheckout).mockRejectedValue({ code: 0 });
    jest.mocked(PaymentService.getPaymentStatus).mockResolvedValue({
      ...pending,
      bookingStatus: BookingPaymentStatus.CANCELLED,
      paymentStatus,
    });
    const hook = await renderBooking();
    await confirm(hook);

    expect(mockReplace).not.toHaveBeenCalled();
    expect(getPendingPayment('user-1')).toBeNull();
    expect(hook().isRecoveryRequired).toBe(false);
  },
);

it('does not treat a missing order as a free booking', async () => {
  jest
    .mocked(PaymentService.checkout)
    .mockResolvedValue({ paymentRequired: true, booking });
  const hook = await renderBooking();
  await confirm(hook);

  expect(PaymentService.openCheckout).not.toHaveBeenCalled();
  expect(mockReplace).not.toHaveBeenCalled();
  expect(hook().paymentError).not.toBeNull();
});

it('confirms an explicitly free, confirmed booking without opening checkout', async () => {
  jest.mocked(PaymentService.checkout).mockResolvedValue({
    paymentRequired: false,
    booking: { ...booking, status: BookingPaymentStatus.CONFIRMED },
  });
  const hook = await renderBooking();
  await confirm(hook);

  expect(PaymentService.openCheckout).not.toHaveBeenCalled();
  expect(mockReplace).toHaveBeenCalledWith(
    'BookingConfirmed',
    expect.objectContaining({ bookingId: 'booking-1' }),
  );
});

it('requires another confirmation when the quoted fare changes', async () => {
  jest.mocked(PaymentService.checkout).mockResolvedValue({
    paymentRequired: true,
    booking,
    order: { ...order, amount: 60000 },
  });
  const hook = await renderBooking();
  await confirm(hook);

  expect(hook().quotedPrice).toBe(600);
  expect(PaymentService.openCheckout).not.toHaveBeenCalled();
  await confirm(hook);
  expect(PaymentService.checkout).toHaveBeenCalledTimes(1);
  expect(PaymentService.openCheckout).toHaveBeenCalledWith(
    expect.objectContaining({ amount: '60000' }),
  );
});

it('starts only one checkout for simultaneous taps', async () => {
  const hook = await renderBooking();
  await act(async () => {
    const first = hook().handleConfirm();
    const second = hook().handleConfirm();
    await jest.runAllTimersAsync();
    await Promise.all([first, second]);
  });

  expect(PaymentService.checkout).toHaveBeenCalledTimes(1);
  expect(PaymentService.openCheckout).toHaveBeenCalledTimes(1);
});

it('keeps recovery available when checkout closes with an unknown outcome', async () => {
  jest.mocked(PaymentService.openCheckout).mockRejectedValue({ code: 0 });
  jest.mocked(PaymentService.getPaymentStatus).mockResolvedValue(pending);
  const hook = await renderBooking();
  await confirm(hook);

  expect(mockReplace).not.toHaveBeenCalled();
  expect(hook().isRecoveryRequired).toBe(true);
  expect(getPendingPayment('user-1')).not.toBeNull();
});
