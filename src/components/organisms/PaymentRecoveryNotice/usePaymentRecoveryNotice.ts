import { useCallback, useEffect, useRef, useState } from 'react';
import { AppState } from 'react-native';
import { showNotification } from '@/components/organisms/GlobalNotification/GlobalNotification';
import { NotificationType } from '@/constants/enums';
import { useTranslation } from '@/hooks/useTranslation';
import { navigationRef } from '@/navigation/navigationService';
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
  isPaymentFlowActive,
  startPaymentFlow,
  subscribeToPaymentRecovery,
  type PendingPayment,
} from '@/serviceManager/paymentRecoveryStore';
import { useAuthStore } from '@/store/useAuthStore';

export const usePaymentRecoveryNotice = () => {
  const user = useAuthStore(state => state.user);
  const authenticated = useAuthStore(
    state => state.isAuthenticated && state.isProfileCompleted,
  );
  const userId = user?.userId || user?.id;
  const { t, translations } = useTranslation();
  const [pending, setPending] = useState<PendingPayment | null>(null);
  const [unavailable, setUnavailable] = useState(false);
  const [loading, setLoading] = useState(false);
  const dismissed = useRef<string | null>(null);
  const autoChecked = useRef<string | null>(null);

  const refresh = useCallback(() => {
    if (
      !authenticated ||
      !userId ||
      isPaymentFlowActive() ||
      !navigationRef.isReady()
    ) {
      setPending(null);
      setUnavailable(false);

      return;
    }
    if (navigationRef.getCurrentRoute()?.name === 'BookingSummary') {
      setPending(null);
      setUnavailable(false);

      return;
    }
    try {
      const record = getPendingPayment(userId);
      setUnavailable(false);
      setPending(
        record && record.bookingId !== dismissed.current ? record : null,
      );
    } catch {
      setUnavailable(true);
      setPending(null);
    }
  }, [authenticated, userId]);

  useEffect(() => {
    dismissed.current = null;
    autoChecked.current = null;
    refresh();
    const unsubscribe = subscribeToPaymentRecovery(refresh);
    const subscription = AppState.addEventListener('change', state => {
      if (state === 'active') {
        dismissed.current = null;
        autoChecked.current = null;
        refresh();
      }
    });

    return () => {
      unsubscribe();
      subscription.remove();
    };
  }, [refresh]);

  const dismiss = useCallback(() => {
    dismissed.current = pending?.bookingId || null;
    setPending(null);
    setUnavailable(false);
  }, [pending]);

  const checkStatus = useCallback(
    async (silent = false) => {
      if (!userId || !pending || !startPaymentFlow()) return;
      const initialRoute =
        navigationRef.getCurrentRoute()?.key ||
        navigationRef.getCurrentRoute()?.name;
      if (!silent) setLoading(true);
      try {
        const status = await reconcilePayment(userId, pending, 1);
        const outcome = status
          ? getPaymentOutcome(
              status,
              pending.paymentRequired,
              Boolean(pending.confirmation.paymentId),
            )
          : PaymentOutcome.PENDING;
        const currentUser = useAuthStore.getState().user;
        if ((currentUser?.userId || currentUser?.id) !== userId) return;
        if (status && outcome === PaymentOutcome.CONFIRMED) {
          await clearPendingPayment(userId);
          setPending(null);
          logConfirmedPayment(pending, status);
          const route = navigationRef.getCurrentRoute();
          if (
            navigationRef.isReady() &&
            dismissed.current !== pending.bookingId &&
            (route?.key || route?.name) === initialRoute
          ) {
            navigationRef.resetRoot({
              index: 0,
              routes: [
                {
                  name: 'BookingConfirmed',
                  params: getRecoveredConfirmation(pending, status),
                },
              ],
            });
          } else {
            showNotification(
              NotificationType.SUCCESS,
              t('common.success'),
              t('bookingConfirmed.confirmedStatusLabel'),
            );
          }
        } else if (outcome === PaymentOutcome.CLOSED) {
          await clearPendingPayment(userId);
          setPending(null);
          showNotification(
            NotificationType.INFO,
            t('notification.paymentFailedTitle'),
            t('bookingSummary.paymentClosed'),
          );
        }
      } catch {
        if (!silent) {
          showNotification(
            NotificationType.ERROR,
            t('common.error'),
            t('bookingSummary.recoveryUnavailable'),
          );
        }
      } finally {
        setLoading(false);
        finishPaymentFlow();
      }
    },
    [pending, t, userId],
  );

  useEffect(() => {
    if (!pending || !userId) return;
    const key = `${userId}:${pending.bookingId}`;
    if (autoChecked.current === key) return;
    autoChecked.current = key;
    checkStatus(true);
  }, [pending, userId, checkStatus]);

  const message = pending
    ? `${translations.bookingSummary.recoveryMessage}\n${t(
        'bookingSummary.recoveryReference',
        { reference: pending.bookingId },
      )}`
    : translations.bookingSummary.recoveryMessage;

  return {
    pending,
    unavailable,
    loading,
    dismiss,
    checkStatus,
    message,
    t: translations.bookingSummary,
  };
};
