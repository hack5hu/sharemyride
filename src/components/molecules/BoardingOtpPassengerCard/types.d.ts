import type { BoardingOtpStatus } from '@/constants/enums';

export interface BoardingOtpPassengerCardProps {
  status: BoardingOtpStatus;
  checkedIn?: boolean;
  canCheckIn?: boolean;
  isLockedOut?: boolean;
  hintMessage?: string | null;
  enteredOtp?: string;
  verifiedAt?: string;
  attemptsRemaining?: number;
  isVerifying?: boolean;
  errorMessage?: string | null;
  onVerifyOtp: (otp: string) => void;
  onClearError?: () => void;
}
