import { showNotification } from '@/components/organisms/GlobalNotification/GlobalNotification';
import { NotificationType, PaymentStatus } from '@/constants/enums';
import {
  AnalyticsEvent,
  AnalyticsService,
} from '@/serviceManager/AnalyticsService';
import {
  PAYMENT_CONFIG_MISSING_ERROR,
  extractRazorpayErrorMessage,
  isRazorpayCancellation,
  isRazorpayTimeout,
} from '@/serviceManager/PaymentService';
import { getErrorMessage } from '@/utils/error';
import { Logger } from '@/utils/logger';

export class PaymentVerificationError extends Error {
  public readonly paymentId: string;

  constructor(paymentId: string, cause: unknown) {
    super(getErrorMessage(cause, 'Payment verification failed'));
    this.name = 'PaymentVerificationError';
    this.paymentId = paymentId;
  }
}

type TranslateFn = (
  path: string,
  params?: Record<string, string | number>,
) => string;

export const handleBookingPaymentError = (
  error: unknown,
  rideId: string,
  t: TranslateFn,
  setPaymentStatus: (status: PaymentStatus) => void,
  onError?: (title: string, message: string) => void,
): void => {
  const reportError = (title: string, message: string) => {
    if (onError) {
      onError(title, message);
    } else {
      showNotification(NotificationType.ERROR, title, message);
    }
  };

  if (error instanceof PaymentVerificationError) {
    setPaymentStatus(PaymentStatus.FAILED);
    Logger.error('[Payment] Verification failed after capture:', {
      paymentId: error.paymentId,
      message: error.message,
    });
    reportError(
      t('notification.paymentFailedTitle'),
      t('notification.paymentVerificationFailed', {
        paymentId: error.paymentId,
      }),
    );

    return;
  }

  if (
    error instanceof Error &&
    error.message === PAYMENT_CONFIG_MISSING_ERROR
  ) {
    setPaymentStatus(PaymentStatus.FAILED);
    reportError(
      t('notification.paymentFailedTitle'),
      t('notification.paymentConfigMissing'),
    );

    return;
  }

  if (isRazorpayTimeout(error)) {
    setPaymentStatus(PaymentStatus.FAILED);
    AnalyticsService.logEvent(AnalyticsEvent.PAYMENT_FAILED, {
      ride_id: rideId,
      reason: 'timeout',
    });
    reportError(
      t('notification.paymentTimeoutTitle'),
      t('notification.paymentTimeoutMessage'),
    );

    return;
  }

  if (isRazorpayCancellation(error)) {
    setPaymentStatus(PaymentStatus.CANCELLED);
    AnalyticsService.logEvent(AnalyticsEvent.PAYMENT_CANCELLED, {
      ride_id: rideId,
    });
    showNotification(
      NotificationType.INFO,
      t('notification.paymentCancelledTitle'),
      t('notification.paymentCancelledMessage'),
    );

    return;
  }

  setPaymentStatus(PaymentStatus.FAILED);
  Logger.error('[Payment] Checkout or order creation failed:', error);
  AnalyticsService.logEvent(AnalyticsEvent.PAYMENT_FAILED, {
    ride_id: rideId,
  });
  reportError(
    t('notification.defaultErrorTitle'),
    extractRazorpayErrorMessage(
      error,
      getErrorMessage(error, t('notification.paymentFailedMessage')),
    ),
  );
};
