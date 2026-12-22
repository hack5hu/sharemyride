import { act } from 'react-test-renderer';
import { PaymentStatus } from '@/constants/enums';
import { PaymentService } from '@/serviceManager/PaymentService';
import { props, renderBooking } from '../testSupport/paymentCompletionHarness';

const mockReplace = jest.fn();

jest.mock('@/hooks/useAppNavigation', () => ({
  useAppNavigation: () => ({ replace: mockReplace }),
}));

jest.mock('@/hooks/useTranslation', () => ({
  useTranslation: () => ({ t: (key: string) => key }),
}));

jest.mock('@/store/useAuthStore', () => ({
  useAuthStore: () => undefined,
}));

jest.mock(
  '@/components/organisms/GlobalNotification/GlobalNotification',
  () => ({
    showNotification: jest.fn(),
  }),
);

jest.mock('@/serviceManager/AnalyticsService', () => ({
  AnalyticsEvent: {
    PAYMENT_INITIATED: 'initiated',
    PAYMENT_SUCCESS: 'success',
    PAYMENT_FAILED: 'failed',
    RIDE_BOOKED: 'booked',
  },
  AnalyticsService: { logEvent: jest.fn() },
}));

jest.mock('@env', () => ({ RAZORPAY_KEY_ID: 'rzp_test_key' }), {
  virtual: true,
});

jest.mock('@/utils/error', () => ({
  getErrorMessage: (_error: unknown, fallback: string) => fallback,
}));

jest.mock('@/serviceManager/axiosClient', () => ({
  __esModule: true,
  default: { post: jest.fn(), get: jest.fn() },
}));

jest.mock('@/serviceManager/PaymentService', () => {
  const actual = jest.requireActual('@/serviceManager/PaymentService');

  return {
    ...actual,
    PaymentService: {
      checkout: jest.fn(),
      openCheckout: jest.fn(),
      getPaymentStatus: jest.fn(),
    },
  };
});

const order = { orderId: 'order-1', amount: 50000, currency: 'INR' };
const status = { bookingId: 'booking-1', bookingStatus: 'HELD' };

describe('payment completion navigation', () => {
  beforeEach(() => {
    jest.resetAllMocks();
    jest.useFakeTimers();
    jest.mocked(PaymentService.checkout).mockResolvedValue({
      paymentRequired: true,
      booking: {
        bookingId: 'booking-1',
        rideId: props.rideId,
        status: 'HELD',
        allocatedSeats: ['2'],
      },
      order,
    });
    jest.mocked(PaymentService.openCheckout).mockResolvedValue({
      razorpay_payment_id: 'payment-1',
      razorpay_order_id: order.orderId,
      razorpay_signature: 'signature-1',
    });
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  const confirm = async (
    getBooking: Awaited<ReturnType<typeof renderBooking>>,
  ) => {
    await act(async () => {
      const completion = getBooking().handleConfirm();
      await jest.runAllTimersAsync();
      await completion;
    });
  };

  it('replaces the summary once when a pending payment becomes paid', async () => {
    jest
      .mocked(PaymentService.getPaymentStatus)
      .mockResolvedValueOnce({
        ...status,
        paid: false,
        paymentStatus: 'PENDING',
      })
      .mockResolvedValueOnce({
        ...status,
        paid: true,
        paymentStatus: PaymentStatus.PAID,
      });
    const booking = await renderBooking();
    await confirm(booking);

    expect(PaymentService.getPaymentStatus).toHaveBeenCalledTimes(2);
    expect(mockReplace).toHaveBeenCalledTimes(1);
    expect(mockReplace).toHaveBeenCalledWith(
      'BookingConfirmed',
      expect.objectContaining({
        bookingId: 'booking-1',
        paymentId: 'payment-1',
      }),
    );
  });

  it.each([PaymentStatus.FAILED, PaymentStatus.CANCELLED])(
    'keeps the summary when verification reports %s',
    async paymentStatus => {
      jest.mocked(PaymentService.getPaymentStatus).mockResolvedValue({
        ...status,
        paid: false,
        paymentStatus,
      });
      const booking = await renderBooking();
      await confirm(booking);

      expect(PaymentService.getPaymentStatus).toHaveBeenCalledTimes(1);
      expect(mockReplace).not.toHaveBeenCalled();
      expect(booking().paymentError).not.toBeNull();
    },
  );

  it('keeps the summary when verification never becomes paid', async () => {
    jest.mocked(PaymentService.getPaymentStatus).mockResolvedValue({
      ...status,
      paid: false,
      paymentStatus: 'PENDING',
    });
    const booking = await renderBooking();
    await confirm(booking);

    expect(PaymentService.getPaymentStatus).toHaveBeenCalledTimes(5);
    expect(mockReplace).not.toHaveBeenCalled();
    expect(booking().paymentError).not.toBeNull();
  });

  it('keeps the summary when the status request fails', async () => {
    jest
      .mocked(PaymentService.getPaymentStatus)
      .mockRejectedValue(new Error('Offline'));
    const booking = await renderBooking();
    await confirm(booking);

    expect(mockReplace).not.toHaveBeenCalled();
    expect(booking().paymentError).not.toBeNull();
  });

  it('replaces the summary without opening checkout when payment is not required', async () => {
    jest.mocked(PaymentService.checkout).mockResolvedValue({
      paymentRequired: false,
      booking: {
        bookingId: 'booking-1',
        rideId: props.rideId,
        status: 'CONFIRMED',
      },
    });
    const booking = await renderBooking();
    await confirm(booking);

    expect(PaymentService.openCheckout).not.toHaveBeenCalled();
    expect(PaymentService.getPaymentStatus).not.toHaveBeenCalled();
    expect(mockReplace).toHaveBeenCalledTimes(1);
    expect(mockReplace).toHaveBeenCalledWith(
      'BookingConfirmed',
      expect.objectContaining({
        bookingId: 'booking-1',
      }),
    );
  });
});
