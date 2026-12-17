import { type RouteProp, useRoute } from '@react-navigation/native';
import { useCallback, useMemo, useState } from 'react';
import { showNotification } from '@/components/organisms/GlobalNotification/GlobalNotification';
import { NotificationType } from '@/constants/enums';
import { useAppNavigation } from '@/hooks/useAppNavigation';
import { useTranslation } from '@/hooks/useTranslation';
import { type RootStackParamList } from '@/navigation/types';
import {
  AnalyticsEvent,
  AnalyticsService,
} from '@/serviceManager/AnalyticsService';
import { RideService } from '@/serviceManager/RideService';
import { useMyRidesStore } from '@/store/useMyRidesStore';
import { getErrorMessage } from '@/utils/error';
import { calculateRefundEstimate } from '@/utils/refundPolicy';

export const useCancelBooking = () => {
  const { goBack, pop } = useAppNavigation();
  const route = useRoute<RouteProp<RootStackParamList, 'CancelBooking'>>();
  const { t: translate, translations } = useTranslation();

  const { bookingId, rideId, paidAmount, departureTimeIso } = route.params;

  const [selectedReasonId, setSelectedReasonId] = useState<string | null>(null);
  const [otherReasonText, setOtherReasonText] = useState('');
  const [isCancelling, setIsCancelling] = useState(false);

  const policy = translations.cancelBookingPolicy;

  const refundEstimate = useMemo(
    () => calculateRefundEstimate(departureTimeIso, paidAmount),
    [departureTimeIso, paidAmount],
  );

  const estimatedRefundText = useMemo(
    () =>
      translate('cancelBookingPolicy.refundSummary', {
        refund: refundEstimate.estimatedRefundAmount.toFixed(0),
        percent: refundEstimate.refundPercentage,
        paid: paidAmount.toFixed(0),
      }),
    [paidAmount, refundEstimate, translate],
  );

  const reasons = useMemo(
    () => [
      { id: 'plans_changed', label: policy.reasonPlansChanged },
      { id: 'found_another', label: policy.reasonFoundAnother },
      { id: 'driver_delay', label: policy.reasonDriverDelay },
      { id: 'wrong_booking', label: policy.reasonWrongBooking },
      { id: 'other', label: policy.reasonOther },
    ],
    [policy],
  );

  const handleSelectReason = useCallback((id: string) => {
    setSelectedReasonId(id);
    if (id !== 'other') {
      setOtherReasonText('');
    }
  }, []);

  const handleConfirmCancel = useCallback(async () => {
    if (!selectedReasonId || isCancelling) return;
    const reason =
      selectedReasonId === 'other'
        ? `other: ${otherReasonText.trim()}`
        : selectedReasonId;

    setIsCancelling(true);
    try {
      await RideService.cancelBooking(bookingId, reason);
      AnalyticsService.logEvent(AnalyticsEvent.RIDE_CANCELLED, {
        type: 'booking',
        id: String(bookingId),
        reason: selectedReasonId,
        estimated_refund: refundEstimate.estimatedRefundAmount,
      });

      const { removeRide } = useMyRidesStore.getState();
      removeRide(1, rideId);

      showNotification(
        NotificationType.SUCCESS,
        translate('common.success'),
        translate('cancelRide.successMessage'),
      );
      pop(2);
    } catch (error) {
      showNotification(
        NotificationType.ERROR,
        translate('common.error'),
        getErrorMessage(error, translate('cancelRide.errorMessage')),
      );
    } finally {
      setIsCancelling(false);
    }
  }, [
    bookingId,
    isCancelling,
    otherReasonText,
    pop,
    refundEstimate.estimatedRefundAmount,
    rideId,
    selectedReasonId,
    translate,
  ]);

  const handleBack = useCallback(() => goBack(), [goBack]);

  return {
    t: policy,
    estimatedRefundText,
    reasons,
    selectedReasonId,
    otherReasonText,
    isCancelling,
    handleSelectReason,
    handleOtherReasonChange: setOtherReasonText,
    handleConfirmCancel,
    handleBack,
  };
};
