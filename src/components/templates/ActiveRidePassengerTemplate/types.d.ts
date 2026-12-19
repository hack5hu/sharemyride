import { DriverDetails } from '@/components/molecules/DriverCardSection';
import { PassengerTimelineItem } from '@/components/molecules/TimelineStopItem';
import { DriverVehicleInfo } from '@/components/templates/ActiveRideDriverTemplate/types.d';
import type { BoardingOtpStatus } from '@/constants/enums';

export { DriverDetails, PassengerTimelineItem, DriverVehicleInfo };

export interface ActiveRidePassengerTemplateProps {
  onBack: () => void;
  etaMinutes: number;
  distanceKm: number;
  otpStatus: BoardingOtpStatus;
  enteredOtp?: string;
  verifiedAt?: string;
  attemptsRemaining?: number;
  isVerifyingOtp: boolean;
  otpErrorMessage?: string | null;
  onVerifyOtp: (otp: string) => void;
  onClearOtpError: () => void;
  driver: DriverDetails;
  vehicleInfo?: DriverVehicleInfo;
  timeline: PassengerTimelineItem[];
  onChatPress: () => void;
  onCallPress: () => void;
  onSafetyCenterPress: () => void;
  nextStopName: string;
  nextStopLat?: number;
  nextStopLon?: number;
  onCopyLocation?: (address: string) => void;
  onOpenMap?: (lat?: number, lon?: number, address?: string) => void;
}
