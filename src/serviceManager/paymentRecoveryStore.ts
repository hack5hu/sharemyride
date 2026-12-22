import * as Keychain from 'react-native-keychain';
import { type VerifyPaymentPayload } from '@/serviceManager/PaymentService';
import { paymentRecoveryStorage } from '@/utils/storage';

export interface PendingPayment {
  bookingId: string;
  confirmation: {
    rideId: string;
    bookedSeats?: string[];
    pickupTime?: string;
    vehicleType?: string;
    departureDate?: string;
    paymentId?: string;
    bookingId?: string | number;
    paidAmount?: number;
  };
  quotedAmount: number;
  paymentRequired: boolean;
}

const storageKey = (userId: string) => `pending-payment:${userId}`;
const verificationService = (userId: string) =>
  `payment-verification:${userId}`;
const listeners = new Set<() => void>();
let active = false;

export const notifyPaymentRecoveryChanged = () => {
  listeners.forEach(listener => listener());
};

export const subscribeToPaymentRecovery = (listener: () => void) => {
  listeners.add(listener);

  return () => {
    listeners.delete(listener);
  };
};

export const isPaymentFlowActive = () => active;

export const startPaymentFlow = () => {
  if (active) return false;
  active = true;

  return true;
};

export const finishPaymentFlow = () => {
  active = false;
  notifyPaymentRecoveryChanged();
};

export const getPendingPayment = (userId: string): PendingPayment | null => {
  const value = paymentRecoveryStorage.getString(storageKey(userId));
  if (!value) return null;
  const record = JSON.parse(value) as PendingPayment;
  if (!record.bookingId || !record.confirmation?.rideId) {
    throw new Error('Invalid pending payment record');
  }

  return record;
};

export const savePendingPayment = (userId: string, payment: PendingPayment) => {
  paymentRecoveryStorage.set(storageKey(userId), JSON.stringify(payment));
  notifyPaymentRecoveryChanged();
};

export const clearPendingPayment = async (userId: string) => {
  paymentRecoveryStorage.remove(storageKey(userId));
  await clearPaymentVerification(userId);
  notifyPaymentRecoveryChanged();
};

export const clearPaymentVerification = async (userId: string) => {
  try {
    await Keychain.resetGenericPassword({
      service: verificationService(userId),
    });
  } catch {
    // The booking reference remains available for status checks.
  }
};

export const savePaymentVerification = async (
  userId: string,
  payload: VerifyPaymentPayload,
) => {
  await Keychain.setGenericPassword('payment', JSON.stringify(payload), {
    service: verificationService(userId),
  });
};

export const getPaymentVerification = async (
  userId: string,
): Promise<VerifyPaymentPayload | null> => {
  const credentials = await Keychain.getGenericPassword({
    service: verificationService(userId),
  });
  if (!credentials) return null;

  return JSON.parse(credentials.password) as VerifyPaymentPayload;
};
