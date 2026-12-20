import { type CancelBookingPolicyTranslations } from '@/constants/localization/types';
import { type RefundTier } from '@/utils/refundPolicy';

export interface CancelBookingReasonItem {
  id: string;
  label: string;
}

export interface CancelBookingTierRow {
  tier: RefundTier;
  label: string;
  retainedPercent: number;
  backPercent: number;
}

export interface CancelBookingTemplateProps {
  t: CancelBookingPolicyTranslations;
  estimatedRefundText: string;
  activeTier: RefundTier;
  tiers: CancelBookingTierRow[];
  reasons: CancelBookingReasonItem[];
  selectedReasonId: string | null;
  otherReasonText: string;
  isCancelling: boolean;
  onSelectReason: (id: string) => void;
  onOtherReasonChange: (text: string) => void;
  onConfirmCancel: () => void;
  onBack: () => void;
}
