export enum ReviewPromptRole {
  DRIVER = 'DRIVER',
  PASSENGER = 'PASSENGER',
}

export interface PendingReviewPassenger {
  id?: string | number;
  userId?: string | number;
  bookingId?: string | number;
  passengerId?: string | number;
  hasRated?: boolean;
}

export interface PendingReviewDriver {
  id?: string | number;
  driverId?: string | number;
  userId?: string | number;
  name?: string;
  photoUrl?: string;
  avatar?: string;
  hasRated?: boolean;
}

export interface PendingReviewRide {
  rideId?: string | number;
  bookingId?: string | number;
  id?: string | number;
  _id?: string | number;
  role?: string;
  status?: string;
  rideStatus?: string;
  hasRated?: boolean;
  isRated?: boolean;
  bookedSeats?: number;
  totalBookedSeats?: number;
  seatsBooked?: number;
  sourceStopName?: string;
  driverId?: string | number;
  userId?: string | number;
  driverName?: string;
  hostName?: string;
  name?: string;
  driverPhotoUrl?: string;
  photoUrl?: string;
  completedAt?: string;
  endTime?: string;
  rideStartTime?: string;
  startTime?: string;
  departureDate?: string;
  requestedAt?: string;
  driver?: PendingReviewDriver;
  myBooking?: { hasRatedDriver?: boolean };
  passengers?: PendingReviewPassenger[];
  coPassengers?: PendingReviewPassenger[];
}

export interface PendingReviewInfo {
  rideId: string;
  isDriver: boolean;
  role: ReviewPromptRole;
  placeName?: string;
  targetUserId?: string;
  targetUserName?: string;
  targetUserAvatar?: string;
  unratedCount?: number;
}

export interface RawMyRidesResponse {
  rides?: PendingReviewRide[];
  data?: PendingReviewRide[];
  content?: PendingReviewRide[];
}
