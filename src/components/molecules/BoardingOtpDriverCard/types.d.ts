export interface BoardingOtpDriverCardProps {
  otp?: string;
  verifiedCount: number;
  totalPassengers: number;
  isLoading?: boolean;
  isRefreshing?: boolean;
  errorMessage?: string | null;
  onCopyOtp: (otp: string) => void;
  onRefreshOtp: () => void;
  onRetry?: () => void;
}
