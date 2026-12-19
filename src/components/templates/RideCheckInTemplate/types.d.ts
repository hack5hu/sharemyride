import type { DriverCardProps } from '@/components/templates/RideInformationTemplate/components/DriverCard';
import type { TimelinePoint } from '@/screens/BookFlow/3_AvailableRides/types';
import type {
  BoardingOtpPassengerEntry,
  RideCheckInState,
} from '@/types/rideCheckIn';

export interface RideCheckInVehicle {
  company?: string;
  model?: string;
  plateNumber?: string;
  color?: string;
  type?: string;
}

export interface RideCheckInTemplateProps {
  isLoading: boolean;
  isRefreshing: boolean;
  isDriver: boolean;
  isCompleted: boolean;
  vehicle?: RideCheckInVehicle;
  driver?: DriverCardProps['driver'];
  timelinePoints?: TimelinePoint[];
  rideCheckIn: RideCheckInState;
  onBack: () => void;
  onRefresh: () => void;
  onChatPress: (passenger: BoardingOtpPassengerEntry) => void;
  onCallPress: (passenger: BoardingOtpPassengerEntry) => void;
  onDriverProfile?: () => void;
  onDriverChat?: () => void;
  onDriverCall?: () => void;
}
