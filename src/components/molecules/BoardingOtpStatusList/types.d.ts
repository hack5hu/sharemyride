import type { BoardingOtpPassengerEntry } from '@/types/rideCheckIn';

export interface BoardingOtpStatusListProps {
  passengers: BoardingOtpPassengerEntry[];
  togglingBookingId?: string | null;
  disabled?: boolean;
  onToggleBoarded?: (bookingId: string, nextBoarded: boolean) => void;
  onChatPress?: (passenger: BoardingOtpPassengerEntry) => void;
  onCallPress?: (passenger: BoardingOtpPassengerEntry) => void;
}
