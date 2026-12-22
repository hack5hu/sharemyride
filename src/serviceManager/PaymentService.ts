import { RAZORPAY_CONFIG_ID, RAZORPAY_KEY_ID } from '@env';
import RazorpayCheckout, {
  type PaymentErrorData,
  type PaymentSuccessData,
  type RazorpayOptions,
  type RazorpayPrefill,
} from 'react-native-razorpay';
import { API_ENDPOINTS } from '@/constants/apiEndpoints';
import { type PaymentCurrency, RazorpayErrorCode } from '@/constants/enums';
import axiosClient from './axiosClient';

export interface CheckoutPayload {
  seatCount: number;
  sourceStopId: number;
  destinationStopId: number;
}

export interface CheckoutBooking {
  bookingId: string;
  rideId: string;
  status: string;
  allocatedSeats?: string[];
  seatCount?: number;
  price?: number;
  message?: string;
  holdExpiresAt?: string;
}

export interface CheckoutOrder {
  orderId: string;
  amount: number;
  currency: string;
  receipt?: string;
  bookingId?: string;
  keyId?: string;
  holdExpiresAt?: string;
  checkoutTimeoutSeconds?: number;
}

export interface CheckoutResponse {
  paymentRequired?: boolean;
  booking?: CheckoutBooking;
  order?: CheckoutOrder;
  message?: string;
}

export interface CreateOrderPayload {
  rideId: string;
  requestedSeatIds: number[];
  sourceStopId: number;
  destinationStopId: number;
  amount: number;
  currency: PaymentCurrency;
}

export interface CreateOrderResponse {
  orderId?: string;
  order_id?: string;
  amount?: number;
  currency?: string;
  key?: string;
  razorpayKey?: string;
  bookingId?: string | number;
}

export interface PaymentHistoryApiItem {
  paymentId: string;
  orderId?: string;
  bookingId: string;
  rideId: string | number;
  amount: number; // in paise
  currency?: string;
  paidAt?: string;
  status: string;
  statusLabel?: string;
  netAmount?: number; // in paise
  refundAmount?: number; // in paise
  cancellationFee?: number; // in paise
  cancellationFeePercent?: number;
  refundStatus?: string;
  razorpayRefundId?: string;
  refundedAt?: string;
  bookingStatus?: string;
  confirmed?: boolean;
  seatCount?: number;
  sourceStopName?: string;
  destinationStopName?: string;
  rideStartTime?: string;
  message?: string;
}

export interface PaymentHistoryResponse {
  status: string;
  message?: string;
  payments: PaymentHistoryApiItem[];
  currentPage: number;
  totalPages: number;
  totalElements: number;
  totalPaid?: number; // in paise
  totalRefunded?: number; // in paise
}

export interface PaymentHistoryItem {
  id: string;
  bookingId: string;
  rideId: string;
  paymentId?: string;
  orderId?: string;
  amount: number; // in rupees
  currency?: string;
  status: string;
  statusLabel?: string;
  bookingStatus?: string;
  paymentMethod?: string;
  paidAt?: string;
  routeLabel: string;
  departureLabel?: string;
  driverName?: string;
  seatCount?: number;
  netAmount?: number; // in rupees
  refundAmount?: number; // in rupees
  cancellationFee?: number; // in rupees
  cancellationFeePercent?: number;
  refundStatus?: string;
  razorpayRefundId?: string;
  refundedAt?: string;
  message?: string;
  entryType?: string;
  direction?: string;
  title?: string;
  subtitle?: string;
  note?: string | null;
}

export interface PassbookSummaryApi {
  paidOnline?: number;
  paidInCash?: number;
  refunded?: number;
  refundInProgress?: number;
  cancellationFees?: number;
  netSpent?: number;
  earnedOnline?: number;
  earnedInCash?: number;
  totalEarned?: number;
  driverFeesDue?: number;
  driverFeesPaid?: number;
}

export interface PassbookEntryApi {
  entryId: string;
  type: string;
  direction: string;
  amount: number; // in paise
  amountText?: string;
  title: string;
  subtitle?: string;
  status: string;
  statusLabel?: string;
  note?: string | null;
  paymentMode?: string;
  rideId: number | string;
  bookingId: string;
  date?: string;
}

export interface PassbookResponse {
  status: string;
  message?: string;
  summary?: PassbookSummaryApi;
  entries: PassbookEntryApi[];
  currentPage: number;
  totalPages: number;
  totalElements: number;
}

export interface PaymentStatusResponse {
  bookingId: string;
  bookingStatus: string;
  paymentStatus: string;
  paid: boolean;
  orderId?: string;
  paymentId?: string;
  amount?: number; // in paise
  paidAt?: string | null;
  holdExpiresAt?: string | null;
  message?: string;
}

export interface VerifyPaymentPayload {
  rideId: string;
  requestedSeatIds: number[];
  sourceStopId: number;
  destinationStopId: number;
  razorpayOrderId: string;
  razorpayPaymentId: string;
  razorpaySignature: string;
  bookingId?: string | number;
}

export interface VerifyPaymentResponse {
  verified?: boolean;
  success?: boolean;
  bookingId?: string | number;
  paymentId?: string;
  message?: string;
}

export interface BuildCheckoutOptionsParams {
  key: string;
  amountInPaise: number;
  currency: string;
  orderId?: string;
  description: string;
  themeColor: string;
  prefill?: RazorpayPrefill;
  notes?: Record<string, string>;
  timeoutSeconds?: number;
}

export const PAYMENT_CONFIG_MISSING_ERROR = 'PAYMENT_CONFIG_MISSING';

export const resolveRazorpayKey = (serverKey?: string): string => {
  const key = (serverKey || RAZORPAY_KEY_ID || '').trim();
  if (!key) {
    throw new Error(PAYMENT_CONFIG_MISSING_ERROR);
  }

  return key;
};

export const toPaise = (amountInRupees: number): number =>
  Math.round(amountInRupees * 100);

export const sanitizeContact = (phone?: string): string | undefined => {
  if (!phone) return undefined;
  const digits = phone.replace(/[^\d+]/g, '');

  return digits.length >= 10 ? digits : undefined;
};

export const isRazorpayTimeout = (error: unknown): boolean => {
  if (!error || typeof error !== 'object') return false;
  const rzpError = error as Partial<PaymentErrorData> & { message?: string };
  const text = [rzpError.description, rzpError.reason, rzpError.message]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();

  return (
    text.includes('timeout') ||
    text.includes('timed out') ||
    text.includes('expired')
  );
};

export const isRazorpayCancellation = (error: unknown): boolean => {
  if (!error || typeof error !== 'object') return false;
  const rzpError = error as Partial<PaymentErrorData>;
  const desc = String(rzpError.description || '').toLowerCase();

  return (
    rzpError.code === RazorpayErrorCode.PAYMENT_CANCELLED ||
    desc.includes('cancel') ||
    desc.includes('dismiss')
  );
};

export const extractRazorpayErrorMessage = (
  error: unknown,
  fallback: string,
): string => {
  if (!error || typeof error !== 'object') return fallback;
  const rzpError = error as Partial<PaymentErrorData>;

  return rzpError.description || rzpError.reason || fallback;
};

const CHECKOUT_TIMEOUT_BUFFER_SECONDS = 30;

export const buildCheckoutOptions = ({
  key,
  amountInPaise,
  currency,
  orderId,
  description,
  themeColor,
  prefill,
  notes,
  timeoutSeconds,
}: BuildCheckoutOptionsParams): RazorpayOptions => {
  const configId = (RAZORPAY_CONFIG_ID || '').trim();
  const rawTimeout =
    typeof timeoutSeconds === 'number' && timeoutSeconds > 0
      ? Math.floor(timeoutSeconds)
      : undefined;
  const validTimeout = rawTimeout
    ? rawTimeout > CHECKOUT_TIMEOUT_BUFFER_SECONDS
      ? rawTimeout - CHECKOUT_TIMEOUT_BUFFER_SECONDS
      : rawTimeout
    : undefined;

  return {
    key,
    amount: String(amountInPaise),
    currency,
    ...(configId ? { checkout_config_id: configId } : {}),
    name: 'ZyncRide',
    description,
    ...(orderId ? { order_id: orderId } : {}),
    ...(prefill ? { prefill } : {}),
    ...(notes ? { notes } : {}),
    ...(validTimeout ? { timeout: validTimeout } : {}),
    theme: { color: themeColor },
  };
};

export const PaymentService = {
  checkout: async (
    rideId: string | number,
    payload: CheckoutPayload,
  ): Promise<CheckoutResponse> => {
    const response = await axiosClient.post<CheckoutResponse>(
      API_ENDPOINTS.PAYMENT.CHECKOUT(rideId),
      payload,
    );

    return response.data;
  },

  createOrder: async (
    payload: CreateOrderPayload,
  ): Promise<CreateOrderResponse> => {
    const response = await axiosClient.post<CreateOrderResponse>(
      API_ENDPOINTS.PAYMENT.CREATE_ORDER,
      payload,
    );

    return response.data;
  },

  getPaymentStatus: async (
    bookingId: string | number,
  ): Promise<PaymentStatusResponse> => {
    const response = await axiosClient.get<PaymentStatusResponse>(
      API_ENDPOINTS.PAYMENT.STATUS(bookingId),
    );

    return response.data;
  },

  getPassbook: async (
    page: number = 0,
    size: number = 20,
  ): Promise<PassbookResponse> => {
    const response = await axiosClient.get<PassbookResponse>(
      `${API_ENDPOINTS.USER.PASSBOOK}?page=${page}&size=${size}`,
    );

    return response.data;
  },

  getPaymentHistory: async (
    page: number = 0,
    size: number = 15,
  ): Promise<PaymentHistoryResponse> => {
    const response = await axiosClient.get<PaymentHistoryResponse>(
      `${API_ENDPOINTS.PAYMENT.HISTORY}?page=${page}&size=${size}`,
    );

    return response.data;
  },

  verifyPayment: async (
    payload: VerifyPaymentPayload,
  ): Promise<VerifyPaymentResponse> => {
    const response = await axiosClient.post<VerifyPaymentResponse>(
      API_ENDPOINTS.PAYMENT.VERIFY,
      payload,
    );

    return response.data;
  },

  openCheckout: async (
    options: RazorpayOptions,
  ): Promise<PaymentSuccessData> => RazorpayCheckout.open(options),
};
