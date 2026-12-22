import { useCallback, useEffect, useState } from 'react';
import { showNotification } from '@/components/organisms/GlobalNotification/GlobalNotification';
import { NotificationType, PaymentStatus } from '@/constants/enums';
import { PaymentOutcome } from '@/serviceManager/paymentReconciliation';
import {
  getPendingPayment,
  type PendingPayment,
} from '@/serviceManager/paymentRecoveryStore';
import { usePaymentCompletion } from './usePaymentCompletion';

type Translate = (
  key: string,
  params?: Record<string, string | number>,
) => string;
type Replace = (
  name: 'BookingConfirmed',
  params: PendingPayment['confirmation'],
) => void;

export const usePaymentRecoveryState = (
  userId: string | undefined,
  replace: Replace,
  t: Translate,
) => {
  const [paymentStatus, setPaymentStatus] = useState(PaymentStatus.IDLE);
  const [paymentError, setPaymentError] = useState<{
    title: string;
    message: string;
  } | null>(null);
  const [pending, setPending] = useState<PendingPayment | null>(null);
  const { complete, checkStatus } = usePaymentCompletion(replace, setPending);

  const reportError = useCallback((title: string, message: string) => {
    setPaymentError({ title, message });
  }, []);
  const clearPaymentError = useCallback(() => setPaymentError(null), []);

  useEffect(() => {
    setPending(null);
    if (!userId) return;
    try {
      setPending(getPendingPayment(userId));
    } catch {
      reportError(
        t('notification.defaultErrorTitle'),
        t('bookingSummary.recoveryUnavailable'),
      );
    }
  }, [userId, t, reportError]);

  const handleCheckStatus = useCallback(async () => {
    if (!userId) return;
    setPaymentStatus(PaymentStatus.VERIFYING);
    try {
      const outcome = await checkStatus(userId);
      if (outcome === PaymentOutcome.CLOSED) {
        showNotification(
          NotificationType.INFO,
          t('notification.paymentFailedTitle'),
          t('bookingSummary.paymentClosed'),
        );
      }
    } catch {
      reportError(
        t('notification.defaultErrorTitle'),
        t('bookingSummary.recoveryUnavailable'),
      );
    } finally {
      setPaymentStatus(PaymentStatus.IDLE);
    }
  }, [checkStatus, reportError, t, userId]);

  return {
    paymentStatus,
    setPaymentStatus,
    paymentError,
    reportError,
    clearPaymentError,
    pending,
    setPending,
    complete,
    handleCheckStatus,
  };
};
