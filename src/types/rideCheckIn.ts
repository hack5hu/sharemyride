import type {
  BoardedBy,
  BoardingOtpStatus,
  TripCheckInStatus,
} from '@/constants/enums';

export interface PassengerCheckInResponse {
  bookingId: string;
  rideId: string | number;
  checkInEnabled: boolean;
  rideStarted: boolean;
  canCheckIn: boolean;
  checkedIn: boolean;
  boardedAt: string | null;
  boardedBy: BoardedBy | null;
  attemptsLeft: number;
  tripStatus: TripCheckInStatus | null;
  message: string | null;
}

export interface BoardingOtpPassengerEntry {
  bookingId: string;
  userId: string;
  name: string;
  avatar?: string;
  phone?: string;
  bookingStatus?: string;
  pickupLocation: string;
  seatCount: number;
  seats: string[];
  checkedIn: boolean;
  boardedBy: BoardedBy | null;
  tripStatus: TripCheckInStatus | null;
  status: BoardingOtpStatus;
  verifiedAt?: string;
}

export interface RideCheckInState {
  checkInEnabled: boolean;
  isDriver: boolean;
  boardingCode: string | null;
  checkedInCount: number;
  totalPassengers: number;
  passengers: BoardingOtpPassengerEntry[];
  bookingId?: string;
  canCheckIn: boolean;
  checkedIn: boolean;
  boardedAt?: string;
  isLockedOut: boolean;
  isCheckingIn: boolean;
  errorMessage: string | null;
  hintMessage?: string | null;
  onCopyCode: (code: string) => void;
  onSubmitCode: (code: string) => void;
  onClearError: () => void;
}
