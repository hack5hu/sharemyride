import React from 'react';
import ReactTestRenderer, { act } from 'react-test-renderer';
import { ThemeProvider } from 'styled-components/native';
import { showNotification } from '@/components/organisms/GlobalNotification/GlobalNotification';
import { NotificationType, PaymentStatus } from '@/constants/enums';
import { PaymentService } from '@/serviceManager/PaymentService';
import { LightTheme } from '@/theme/light';
import { useRazorpayBooking } from '../useRazorpayBooking';

const mockReplace = jest.fn();

jest.mock('@/hooks/useAppNavigation', () => ({
  useAppNavigation: () => ({
    replace: mockReplace,
  }),
}));

jest.mock('@/hooks/useTranslation', () => ({
  useTranslation: () => ({
    t: (key: string, params?: Record<string, string | number>) =>
      params ? `${key}:${JSON.stringify(params)}` : key,
  }),
}));

jest.mock('@/store/useAuthStore', () => ({
  useAuthStore: (
    selector: (s: { user: { name: string; phoneNumber: string } }) => unknown,
  ) => selector({ user: { name: 'Test User', phoneNumber: '9876543210' } }),
}));

jest.mock(
  '@/components/organisms/GlobalNotification/GlobalNotification',
  () => ({
    showNotification: jest.fn(),
  }),
);

jest.mock('@/serviceManager/AnalyticsService', () => ({
  AnalyticsEvent: {
    PAYMENT_INITIATED: 'payment_initiated',
    PAYMENT_SUCCESS: 'payment_success',
    PAYMENT_FAILED: 'payment_failed',
    PAYMENT_CANCELLED: 'payment_cancelled',
    RIDE_BOOKED: 'ride_booked',
  },
  AnalyticsService: {
    logEvent: jest.fn(),
  },
}));

jest.mock(
  '@env',
  () => ({
    RAZORPAY_KEY_ID: 'rzp_test_env_fallback',
  }),
  { virtual: true },
);

jest.mock('@/utils/error', () => ({
  getErrorMessage: (_error: unknown, fallback?: string) =>
    fallback || 'Error',
}));

jest.mock('@/serviceManager/axiosClient', () => ({
  __esModule: true,
  default: {
    post: jest.fn(),
    get: jest.fn(),
  },
}));

jest.mock('@/serviceManager/PaymentService', () => {
  const actual = jest.requireActual('@/serviceManager/PaymentService');

  return {
    ...actual,
    PaymentService: {
      checkout: jest.fn(),
      openCheckout: jest.fn(),
      verifyPayment: jest.fn(),
      getPaymentStatus: jest.fn(),
    },
  };
});

const renderHook = async (
  props: Parameters<typeof useRazorpayBooking>[0],
): Promise<{ current: ReturnType<typeof useRazorpayBooking> }> => {
  const result: { current: ReturnType<typeof useRazorpayBooking> | null } = {
    current: null,
  };

  const TestComponent: React.FC = () => {
    result.current = useRazorpayBooking(props);

    return null;
  };

  await act(async () => {
    ReactTestRenderer.create(
      <ThemeProvider theme={LightTheme}>
        <TestComponent />
      </ThemeProvider>,
    );
  });

  return result as { current: ReturnType<typeof useRazorpayBooking> };
};

describe('useRazorpayBooking', () => {
  const baseProps = {
    rideId: 'ride-42',
    sourceStopId: 1,
    destinationStopId: 2,
    selectedSeats: new Set<string | number>([2, 3]),
    totalPrice: 500,
    departureTime: '10:00 AM',
    departureDate: '18 Dec',
    vehicleType: 'CAR_5_SEATER',
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('checks payment status before replacing with BookingConfirmed', async () => {
    (PaymentService.checkout as jest.Mock).mockResolvedValueOnce({
      paymentRequired: true,
      booking: {
        bookingId: 'bk_1',
        allocatedSeats: ['2A', '2C'],
      },
      order: {
        orderId: 'order_1',
        amount: 50000,
        currency: 'INR',
        keyId: 'rzp_test_key',
      },
    });
    (PaymentService.openCheckout as jest.Mock).mockResolvedValueOnce({
      razorpay_payment_id: 'pay_1',
      razorpay_order_id: 'order_1',
      razorpay_signature: 'sig_1',
    });
    (PaymentService.getPaymentStatus as jest.Mock).mockResolvedValueOnce({
      bookingId: 'bk_1',
      paymentId: 'pay_1',
      bookingStatus: 'CONFIRMED',
      paymentStatus: PaymentStatus.PAID,
      paid: true,
    });

    const hook = await renderHook(baseProps);

    await act(async () => {
      await hook.current.handleConfirm();
    });

    expect(PaymentService.checkout).toHaveBeenCalledTimes(1);
    expect(PaymentService.openCheckout).toHaveBeenCalledTimes(1);
    expect(PaymentService.getPaymentStatus).toHaveBeenCalledWith('bk_1');
    expect(mockReplace).toHaveBeenCalledWith('BookingConfirmed', {
      rideId: 'ride-42',
      bookedSeats: ['2A', '2C'],
      pickupTime: '10:00 AM',
      vehicleType: 'CAR_5_SEATER',
      departureDate: '18 Dec',
      paymentId: 'pay_1',
      bookingId: 'bk_1',
      paidAmount: 500,
    });
  });

  it('shows INFO notification and skips replace when user cancels', async () => {
    (PaymentService.checkout as jest.Mock).mockResolvedValueOnce({
      paymentRequired: true,
      booking: { bookingId: 'bk_2' },
      order: {
        orderId: 'order_2',
        amount: 50000,
        currency: 'INR',
        keyId: 'rzp_test_key',
      },
    });
    (PaymentService.openCheckout as jest.Mock).mockRejectedValueOnce({
      code: 0,
      description: 'Payment Cancelled',
    });

    const hook = await renderHook(baseProps);

    await act(async () => {
      await hook.current.handleConfirm();
    });

    expect(PaymentService.getPaymentStatus).not.toHaveBeenCalled();
    expect(mockReplace).not.toHaveBeenCalled();
    expect(showNotification).toHaveBeenCalledWith(
      NotificationType.INFO,
      'notification.paymentCancelledTitle',
      'notification.paymentCancelledMessage',
    );
  });

  it('guards against invalid zero fare amount', async () => {
    const hook = await renderHook({ ...baseProps, totalPrice: 0 });

    await act(async () => {
      await hook.current.handleConfirm();
    });

    expect(PaymentService.checkout).not.toHaveBeenCalled();
    expect(showNotification).toHaveBeenCalledWith(
      NotificationType.ERROR,
      'notification.defaultErrorTitle',
      'notification.invalidPaymentAmount',
    );
  });
});
