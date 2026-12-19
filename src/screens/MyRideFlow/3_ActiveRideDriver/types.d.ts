import type { RouteProp } from '@react-navigation/native';
import type {
  DriverStop,
  DriverVehicleInfo,
  GroupedStop,
  NextStopInfo,
} from '@/components/templates/ActiveRideDriverTemplate';
import type {
  DriverDetails,
  PassengerTimelineItem,
} from '@/components/templates/ActiveRidePassengerTemplate';
import type { BoardingOtpStatus } from '@/constants/enums';
import type { RootStackParamList } from '@/navigation/types.d';
import type { BoardingOtpPassengerEntry } from '@/store/liveRideTypes';

export type ActiveRideRouteProp = RouteProp<
  RootStackParamList,
  'ActiveRide' | 'ActiveRideDriver' | 'ActiveRidePassenger'
>;

export interface UseActiveRideReturn {
  isPassenger: boolean;
  handleBack: () => void;
  handleSafetyCenterPress: () => void;
  // Boarding OTP shared & driver state
  boardingOtp?: string;
  otpStatus: BoardingOtpStatus;
  enteredOtp?: string;
  verifiedAt?: string;
  attemptsRemaining?: number;
  verifiedCount: number;
  totalPassengers: number;
  otpPassengers: BoardingOtpPassengerEntry[];
  isOtpLoading: boolean;
  isRefreshingOtp: boolean;
  isVerifyingOtp: boolean;
  otpErrorMessage: string | null;
  handleCopyOtp: (otp: string) => void;
  handleRefreshOtp: () => void;
  handleRetryOtp: () => void;
  handleVerifyOtp: (otp: string) => void;
  handleClearOtpError: () => void;
  // Driver specific
  nextStop: NextStopInfo;
  groupedStops: GroupedStop[];
  vehicleInfo: DriverVehicleInfo;
  handleDriverChatPress: (stop: DriverStop) => void;
  handleDriverCallPress: (stop: DriverStop) => void;
  // Passenger specific
  passengerEtaMinutes: number;
  passengerDistanceKm: number;
  driverDetails: DriverDetails;
  passengerTimeline: PassengerTimelineItem[];
  handlePassengerChatPress: () => void;
  handlePassengerCallPress: () => void;
  nextStopName: string;
  nextStopLat?: number;
  nextStopLon?: number;
  handleCopyLocation: (address: string) => void;
  handleOpenMap: (lat?: number, lon?: number, address?: string) => void;
}
