export const mockReplace = jest.fn();
const mockTranslate = (key: string) => key;

jest.mock('@/hooks/useAppNavigation', () => ({
  useAppNavigation: () => ({ replace: mockReplace }),
}));

jest.mock('@/hooks/useTranslation', () => ({
  useTranslation: () => ({
    t: mockTranslate,
    translations: { bookingSummary: { recoveryMessage: 'Recovery message' } },
  }),
}));

jest.mock('@/store/useAuthStore', () => {
  const state = {
    user: { userId: 'user-1' },
    isAuthenticated: true,
    isProfileCompleted: true,
  };

  return {
    useAuthStore: Object.assign(
      (selector: (value: typeof state) => unknown) => selector(state),
      { getState: () => state },
    ),
  };
});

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
    PAYMENT_CANCELLED: 'cancelled',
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

jest.mock('@/utils/storage', () => {
  const values = new Map<string, string>();

  return {
    paymentRecoveryStorage: {
      getString: (key: string) => values.get(key),
      set: (key: string, value: string) => values.set(key, value),
      remove: (key: string) => values.delete(key),
    },
  };
});

jest.mock('react-native-keychain', () => {
  const values = new Map<string, string>();

  return {
    setGenericPassword: async (
      _name: string,
      value: string,
      options: { service: string },
    ) => {
      values.set(options.service, value);
    },
    getGenericPassword: async (options: { service: string }) => {
      const value = values.get(options.service);

      return value ? { password: value } : false;
    },
    resetGenericPassword: async (options: { service: string }) => {
      values.delete(options.service);
    },
  };
});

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
      verifyPayment: jest.fn(),
    },
  };
});
