import RazorpayCheckout from 'react-native-razorpay';
import { PaymentCurrency } from '@/constants/enums';
import axiosClient from '../axiosClient';
import {
  PAYMENT_CONFIG_MISSING_ERROR,
  PaymentService,
  buildCheckoutOptions,
  extractRazorpayErrorMessage,
  isRazorpayCancellation,
  resolveRazorpayKey,
  sanitizeContact,
  toPaise,
} from '../PaymentService';

jest.mock(
  '@env',
  () => ({
    RAZORPAY_KEY_ID: 'rzp_test_env_fallback',
  }),
  { virtual: true },
);

jest.mock('../axiosClient', () => ({
  __esModule: true,
  default: {
    post: jest.fn(),
  },
}));

describe('PaymentService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('converts rupees to integer paise', () => {
    expect(toPaise(250)).toBe(25000);
    expect(toPaise(199.99)).toBe(19999);
  });

  it('resolves server key first and falls back to env key', () => {
    expect(resolveRazorpayKey('rzp_test_server')).toBe('rzp_test_server');
    expect(resolveRazorpayKey(undefined)).toBeTruthy();
  });

  it('sanitizes contact numbers', () => {
    expect(sanitizeContact('+91 98765 43210')).toBe('+919876543210');
    expect(sanitizeContact('123')).toBeUndefined();
  });

  it('detects Razorpay cancellation errors', () => {
    expect(isRazorpayCancellation({ code: 0, description: 'Cancelled' })).toBe(
      true,
    );
    expect(
      isRazorpayCancellation({ code: 2, description: 'Payment cancelled by user' }),
    ).toBe(true);
    expect(
      isRazorpayCancellation({ code: 2, description: 'Network error' }),
    ).toBe(false);
  });

  it('extracts Razorpay error descriptions safely', () => {
    expect(
      extractRazorpayErrorMessage({ description: 'Card declined' }, 'Fallback'),
    ).toBe('Card declined');
    expect(extractRazorpayErrorMessage(null, 'Fallback')).toBe('Fallback');
  });

  it('builds valid Razorpay checkout options', () => {
    const options = buildCheckoutOptions({
      key: 'rzp_test_123',
      amountInPaise: 50000,
      currency: PaymentCurrency.INR,
      orderId: 'order_123',
      description: 'Seat booking for 1 seat',
      themeColor: '#0058bc',
      prefill: { name: 'Asha', contact: '9876543210' },
    });

    expect(options).toMatchObject({
      key: 'rzp_test_123',
      amount: '50000',
      currency: 'INR',
      name: 'ZyncRide',
      description: 'Seat booking for 1 seat',
      order_id: 'order_123',
      prefill: { name: 'Asha', contact: '9876543210' },
      theme: { color: '#0058bc' },
    });
  });

  it('creates order, opens checkout, and verifies payment via axiosClient', async () => {
    (axiosClient.post as jest.Mock)
      .mockResolvedValueOnce({ data: { orderId: 'order_abc', amount: 30000 } })
      .mockResolvedValueOnce({ data: { verified: true, bookingId: 99 } });

    (RazorpayCheckout.open as jest.Mock).mockResolvedValueOnce({
      razorpay_payment_id: 'pay_123',
      razorpay_order_id: 'order_abc',
      razorpay_signature: 'sig_xyz',
    });

    const order = await PaymentService.createOrder({
      rideId: 'ride-1',
      requestedSeatIds: [2],
      sourceStopId: 10,
      destinationStopId: 20,
      amount: 300,
      currency: PaymentCurrency.INR,
    });
    expect(order.orderId).toBe('order_abc');

    const checkoutRes = await PaymentService.openCheckout({
      key: 'rzp_test_123',
      amount: '30000',
      currency: PaymentCurrency.INR,
      order_id: order.orderId,
    });
    expect(checkoutRes.razorpay_payment_id).toBe('pay_123');

    const verifyRes = await PaymentService.verifyPayment({
      rideId: 'ride-1',
      requestedSeatIds: [2],
      sourceStopId: 10,
      destinationStopId: 20,
      razorpayOrderId: 'order_abc',
      razorpayPaymentId: 'pay_123',
      razorpaySignature: 'sig_xyz',
    });
    expect(verifyRes.verified).toBe(true);
    expect(PAYMENT_CONFIG_MISSING_ERROR).toBe('PAYMENT_CONFIG_MISSING');
  });
});
