export interface Passenger {
  id?: string;
  passengerId?: string;
  bookingId?: string;
  name: string;
  photoUrl?: string;
  segment?: string;
  seatsBooked?: number;
  seatNames?: string[];
  seatId?: string[];
  seatIds?: (string | number)[];
  hasRated?: boolean;
}

export interface PassengerManagementProps {
  rideId?: string;
  isDriver: boolean;
  passengers?: Passenger[];
  seatsLeft: number;
  onCancelPassenger?: (id: string) => void;
  onPassengerPress?: (id: string) => void;
  hideActions?: boolean;
  vehicleType?: string;
  onRatePassenger?: (id: string, name: string, avatarUrl?: string) => void;
  isCompleted?: boolean;
}
