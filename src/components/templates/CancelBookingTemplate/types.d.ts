import { type CancelBookingPolicyTranslations } from '@/constants/localization/types';

export interface CancelBookingReasonItem {
  id: string;
  label: string;
}

export interface CancelBookingTemplateProps {
  t: CancelBookingPolicyTranslations;
  estimatedRefundText: string;
  reasons: CancelBookingReasonItem[];
  selectedReasonId: string | null;
  otherReasonText: string;
  isCancelling: boolean;
  onSelectReason: (id: string) => void;
  onOtherReasonChange: (text: string) => void;
  onConfirmCancel: () => void;
  onBack: () => void;
}
