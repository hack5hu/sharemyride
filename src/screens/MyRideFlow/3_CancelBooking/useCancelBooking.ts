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
import {
  calculateRefundEstimate,
  RefundTier,
} from '@/utils/refundPolicy';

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
        fee: refundEstimate.feeAmount.toFixed(0),
      }),
    [paidAmount, refundEstimate, translate],
  );

  const tiers = useMemo(
    () => [
      {
        tier: RefundTier.OVER_6_HOURS,
        label: policy.tier6Plus,
        retainedPercent: 3,
        backPercent: 97,
      },
      {
        tier: RefundTier.FOUR_TO_SIX_HOURS,
        label: policy.tier4To6,
        retainedPercent: 10,
        backPercent: 90,
      },
      {
        tier: RefundTier.TWO_TO_FOUR_HOURS,
        label: policy.tier2To4,
        retainedPercent: 20,
        backPercent: 80,
      },
      {
        tier: RefundTier.ONE_TO_TWO_HOURS,
        label: policy.tier1To2,
        retainedPercent: 30,
        backPercent: 70,
      },
      {
        tier: RefundTier.UNDER_1_HOUR,
        label: policy.tierUnder1,
        retainedPercent: 40,
        backPercent: 60,
      },
      {
        tier: RefundTier.AFTER_START,
        label: policy.tierAfterStart,
        retainedPercent: 50,
        backPercent: 50,
      },
    ],
    [policy],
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
    activeTier: refundEstimate.tier,
    tiers,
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
