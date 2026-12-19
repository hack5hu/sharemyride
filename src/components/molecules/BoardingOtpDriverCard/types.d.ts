export interface BoardingOtpDriverCardProps {
  otp?: string | null;
  verifiedCount: number;
  totalPassengers: number;
  started?: boolean;
  completed?: boolean;
  message?: string | null;
  isLoading?: boolean;
  isStartingRide?: boolean;
  isCompletingRide?: boolean;
  errorMessage?: string | null;
  onCopyOtp: (otp: string) => void;
  onStartRide?: () => void;
  onEndRide?: () => void;
  onRetry?: () => void;
}
