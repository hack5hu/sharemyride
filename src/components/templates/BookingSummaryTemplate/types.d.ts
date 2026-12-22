import { type BookingSummaryTranslations } from '@/constants/localization/types';

export interface BookingSummaryStop {
  time: string;
  city: string;
  address: string;
}

export interface BookingSummaryDriver {
  name: string;
  avatar: string;
  rating: number;
  isVerified: boolean;
}

export interface BookingSummaryTemplateProps {
  t: BookingSummaryTranslations;
  seatSummaryText: string;
  dateLabel: string;
  durationLabel?: string;
  pickup: BookingSummaryStop;
  dropoff: BookingSummaryStop;
  driver: BookingSummaryDriver;
  isBooking: boolean;
  isVerifying: boolean;
  isRecoveryRequired: boolean;
  recoveryReference?: string;
  fareUpdated: boolean;
  verificationMessage: string;
  paymentError?: { title: string; message: string } | null;
  errorConfirmLabel?: string;
  onDismissPaymentError?: () => void;
  onBack: () => void;
  onConfirmAndPay: () => void;
  onCheckStatus: () => void;
}
