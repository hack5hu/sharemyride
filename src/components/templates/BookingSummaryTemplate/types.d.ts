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
  verificationMessage: string;
  onBack: () => void;
  onConfirmAndPay: () => void;
}
