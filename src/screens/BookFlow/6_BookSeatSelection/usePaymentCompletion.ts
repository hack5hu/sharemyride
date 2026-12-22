import { useCallback } from 'react';
import {
  getPaymentOutcome,
  getRecoveredConfirmation,
  logConfirmedPayment,
  PaymentOutcome,
  reconcilePayment,
} from '@/serviceManager/paymentReconciliation';
import {
  clearPendingPayment,
  finishPaymentFlow,
  getPendingPayment,
  savePaymentVerification,
  startPaymentFlow,
} from '@/serviceManager/paymentRecoveryStore';
import { type PendingPayment } from '@/serviceManager/paymentRecoveryStore';
import {
  PaymentService,
  type VerifyPaymentPayload,
} from '@/serviceManager/PaymentService';
import { useAuthStore } from '@/store/useAuthStore';

export const recordPaymentCallback = async (
  userId: string,
  payload: VerifyPaymentPayload,
) => {
  try {
    await savePaymentVerification(userId, payload);
  } catch {
    // Submit immediately if the device cannot save the callback.
    try {
      await PaymentService.verifyPayment(payload);
    } catch {
      // Recovery can still use the booking status.
    }
  }
};

export const usePaymentCompletion = (
  replace: (
    name: 'BookingConfirmed',
    params: PendingPayment['confirmation'],
  ) => void,
  setPending: (pending: PendingPayment | null) => void,
) => {
  const complete = useCallback(
    async (userId: string, pending: PendingPayment, attempts = 5) => {
      const initialUser = useAuthStore.getState().user;
      if ((initialUser?.userId || initialUser?.id) !== userId) {
        return PaymentOutcome.PENDING;
      }
      const status = await reconcilePayment(userId, pending, attempts);
      const user = useAuthStore.getState().user;
      if ((user?.userId || user?.id) !== userId) return PaymentOutcome.PENDING;
      const outcome = status
        ? getPaymentOutcome(
            status,
            pending.paymentRequired,
            Boolean(pending.confirmation.paymentId),
          )
        : PaymentOutcome.PENDING;
      if (status && outcome === PaymentOutcome.CONFIRMED) {
        await clearPendingPayment(userId);
        setPending(null);
        const confirmation = getRecoveredConfirmation(pending, status);
        replace('BookingConfirmed', confirmation);
        logConfirmedPayment(pending, status);
      } else if (outcome === PaymentOutcome.CLOSED) {
        await clearPendingPayment(userId);
        setPending(null);
      } else {
        setPending(pending);
      }

      return outcome;
    },
    [replace, setPending],
  );

  const checkStatus = useCallback(
    async (userId: string) => {
      if (!startPaymentFlow()) return;
      try {
        const pending = getPendingPayment(userId);
        if (pending) return await complete(userId, pending);
        setPending(null);

        return PaymentOutcome.PENDING;
      } finally {
        finishPaymentFlow();
      }
    },
    [complete, setPending],
  );

  return { complete, checkStatus };
};
