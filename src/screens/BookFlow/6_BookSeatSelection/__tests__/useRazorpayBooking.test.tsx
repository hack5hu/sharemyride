import React from 'react';
import ReactTestRenderer, { act } from 'react-test-renderer';
import { ThemeProvider } from 'styled-components/native';
import { showNotification } from '@/components/organisms/GlobalNotification/GlobalNotification';
import { NotificationType } from '@/constants/enums';
import { PaymentService } from '@/serviceManager/PaymentService';
import { LightTheme } from '@/theme/light';
import { useRazorpayBooking } from '../useRazorpayBooking';

const mockNavigate = jest.fn();

jest.mock('@/hooks/useAppNavigation', () => ({
  useAppNavigation: () => ({
    navigate: mockNavigate,
  }),
}));

jest.mock('@/hooks/useTranslation', () => ({
  useTranslation: () => ({
    t: (key: string, params?: Record<string, string | number>) =>
      params ? `${key}:${JSON.stringify(params)}` : key,
  }),
}));

jest.mock('@/store/useAuthStore', () => ({
  useAuthStore: (selector: (s: { user: { name: string; phoneNumber: string } }) => unknown) =>
    selector({ user: { name: 'Test User', phoneNumber: '9876543210' } }),
}));

jest.mock('@/components/organisms/GlobalNotification/GlobalNotification', () => ({
  showNotification: jest.fn(),
}));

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
  getErrorMessage: (_error: unknown, fallback?: string) => fallback || 'Error',
}));

jest.mock('@/serviceManager/axiosClient', () => ({
  __esModule: true,
  default: {
    post: jest.fn(),
  },
}));

jest.mock('@/serviceManager/PaymentService', () => {
  const actual = jest.requireActual('@/serviceManager/PaymentService');

  return {
    ...actual,
    PaymentService: {
      createOrder: jest.fn(),
      openCheckout: jest.fn(),
      verifyPayment: jest.fn(),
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

  it('creates order, opens Razorpay, verifies payment, and navigates on success', async () => {
    (PaymentService.createOrder as jest.Mock).mockResolvedValueOnce({
      orderId: 'order_1',
      amount: 50000,
      currency: 'INR',
      key: 'rzp_test_key',
    });
    (PaymentService.openCheckout as jest.Mock).mockResolvedValueOnce({
      razorpay_payment_id: 'pay_1',
      razorpay_order_id: 'order_1',
      razorpay_signature: 'sig_1',
    });
    (PaymentService.verifyPayment as jest.Mock).mockResolvedValueOnce({
      verified: true,
      bookingId: 101,
    });

    const hook = await renderHook(baseProps);

    await act(async () => {
      await hook.current.handleConfirm();
    });

    expect(PaymentService.createOrder).toHaveBeenCalledTimes(1);
    expect(PaymentService.openCheckout).toHaveBeenCalledTimes(1);
    expect(PaymentService.verifyPayment).toHaveBeenCalledTimes(1);
    expect(mockNavigate).toHaveBeenCalledWith('BookingConfirmed', {
      rideId: 'ride-42',
      bookedSeats: ['2', '3'],
      pickupTime: '10:00 AM',
      vehicleType: 'CAR_5_SEATER',
      departureDate: '18 Dec',
      paymentId: 'pay_1',
      bookingId: 101,
    });
  });

  it('shows INFO notification and skips verify/navigation when user cancels', async () => {
    (PaymentService.createOrder as jest.Mock).mockResolvedValueOnce({
      orderId: 'order_2',
      amount: 50000,
      key: 'rzp_test_key',
    });
    (PaymentService.openCheckout as jest.Mock).mockRejectedValueOnce({
      code: 0,
      description: 'Payment Cancelled',
    });

    const hook = await renderHook(baseProps);

    await act(async () => {
      await hook.current.handleConfirm();
    });

    expect(PaymentService.verifyPayment).not.toHaveBeenCalled();
    expect(mockNavigate).not.toHaveBeenCalled();
    expect(showNotification).toHaveBeenCalledWith(
      NotificationType.INFO,
      'notification.paymentCancelledTitle',
      'notification.paymentCancelledMessage',
    );
  });

  it('shows verification error with paymentId when verifyPayment fails after capture', async () => {
    (PaymentService.createOrder as jest.Mock).mockResolvedValueOnce({
      orderId: 'order_3',
      amount: 50000,
      key: 'rzp_test_key',
    });
    (PaymentService.openCheckout as jest.Mock).mockResolvedValueOnce({
      razorpay_payment_id: 'pay_captured_99',
      razorpay_order_id: 'order_3',
      razorpay_signature: 'sig_3',
    });
    (PaymentService.verifyPayment as jest.Mock).mockRejectedValueOnce(
      new Error('Timeout'),
    );

    const hook = await renderHook(baseProps);

    await act(async () => {
      await hook.current.handleConfirm();
    });

    expect(mockNavigate).not.toHaveBeenCalled();
    expect(showNotification).toHaveBeenCalledWith(
      NotificationType.ERROR,
      'notification.paymentFailedTitle',
      expect.stringContaining('pay_captured_99'),
    );
  });

  it('guards against invalid zero fare amount', async () => {
    const hook = await renderHook({ ...baseProps, totalPrice: 0 });

    await act(async () => {
      await hook.current.handleConfirm();
    });

    expect(PaymentService.createOrder).not.toHaveBeenCalled();
    expect(showNotification).toHaveBeenCalledWith(
      NotificationType.ERROR,
      'notification.defaultErrorTitle',
      'notification.invalidPaymentAmount',
    );
  });
});
