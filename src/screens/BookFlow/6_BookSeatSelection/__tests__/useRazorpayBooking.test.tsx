import { mockReplace } from '../testSupport/paymentTestSetup';
import { act } from 'react-test-renderer';
import { showNotification } from '@/components/organisms/GlobalNotification/GlobalNotification';
import {
  BookingPaymentStatus,
  NotificationType,
  PaymentStatus,
} from '@/constants/enums';
import {
  clearPendingPayment,
  getPendingPayment,
} from '@/serviceManager/paymentRecoveryStore';
import { PaymentService } from '@/serviceManager/PaymentService';
import { renderBooking } from '../testSupport/paymentCompletionHarness';

const order = { orderId: 'order-1', amount: 50000, currency: 'INR' };
const booking = {
  bookingId: 'booking-1',
  rideId: 'ride-42',
  status: 'HELD',
  allocatedSeats: ['2'],
};
const paid = {
  bookingId: 'booking-1',
  bookingStatus: BookingPaymentStatus.CONFIRMED,
  paid: true,
  paymentStatus: PaymentStatus.PAID,
  paymentId: 'payment-1',
  amount: 50000,
};

beforeEach(async () => {
  await clearPendingPayment('user-1');
  jest.resetAllMocks();
  jest
    .mocked(PaymentService.checkout)
    .mockResolvedValue({ paymentRequired: true, booking, order });
  jest.mocked(PaymentService.openCheckout).mockResolvedValue({
    razorpay_payment_id: 'payment-1',
    razorpay_order_id: 'order-1',
    razorpay_signature: 'signature-1',
  });
  jest.mocked(PaymentService.getPaymentStatus).mockResolvedValue(paid);
  jest
    .mocked(PaymentService.verifyPayment)
    .mockResolvedValue({ verified: true });
});

it('confirms only after payment and booking are confirmed', async () => {
  const hook = await renderBooking();
  await act(async () => {
    await hook().handleConfirm();
  });

  expect(PaymentService.verifyPayment).toHaveBeenCalledWith(
    expect.objectContaining({
      bookingId: 'booking-1',
      razorpayPaymentId: 'payment-1',
    }),
  );
  expect(mockReplace).toHaveBeenCalledTimes(1);
  expect(mockReplace).toHaveBeenCalledWith(
    'BookingConfirmed',
    expect.objectContaining({
      bookingId: 'booking-1',
      paymentId: 'payment-1',
      paidAmount: 500,
    }),
  );
  expect(getPendingPayment('user-1')).toBeNull();
});

it('checks status after checkout closes and allows retry only after a terminal failure', async () => {
  jest.mocked(PaymentService.openCheckout).mockRejectedValue({ code: 0 });
  jest.mocked(PaymentService.getPaymentStatus).mockResolvedValue({
    ...paid,
    paid: false,
    paymentStatus: PaymentStatus.CANCELLED,
    bookingStatus: BookingPaymentStatus.CANCELLED,
  });
  const hook = await renderBooking();
  await act(async () => {
    await hook().handleConfirm();
  });

  expect(mockReplace).not.toHaveBeenCalled();
  expect(getPendingPayment('user-1')).toBeNull();
  expect(showNotification).toHaveBeenCalledWith(
    NotificationType.INFO,
    'notification.paymentFailedTitle',
    'bookingSummary.paymentClosed',
  );
});

it('rejects a zero fare before creating checkout', async () => {
  const hook = await renderBooking({ totalPrice: 0 });
  await act(async () => {
    await hook().handleConfirm();
  });

  expect(PaymentService.checkout).not.toHaveBeenCalled();
  expect(mockReplace).not.toHaveBeenCalled();
});
