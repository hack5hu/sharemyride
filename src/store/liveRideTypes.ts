import type { BoardingOtpStatus } from '@/constants/enums';
import type { ActiveRideRole } from '@/navigation/types.d';

export interface LiveRideVehicle {
  vehicleNumber?: string;
  numberPlate?: string;
  licensePlate?: string;
  registrationNumber?: string;
  number?: string;
  company?: string;
  model?: string;
  color?: string;
  fuelType?: string;
  batteryPercentage?: number;
  type?: string;
}

export interface LiveRideDriver {
  id?: string;
  name?: string;
  photoUrl?: string;
  rating?: number;
  phoneNumber?: string;
}

export interface LiveRideStop {
  id?: string | number;
  stopName?: string;
  name?: string;
  arrivalTime?: string;
  lat?: number;
  latitude?: number;
  lon?: number;
  lng?: number;
  longitude?: number;
}

export interface LiveRidePassenger {
  bookingId?: string | number;
  passengerId?: string;
  userId?: string;
  name?: string;
  photoUrl?: string;
  phoneNumber?: string;
  phone?: string;
  sourceStopId?: string | number;
  sourceStopName?: string;
  status?: string;
  seatCount?: number;
  seats?: number;
  seatIds?: Array<string | number>;
  lat?: number;
  latitude?: number;
  currentLat?: number;
  lng?: number;
  lon?: number;
  longitude?: number;
  currentLng?: number;
  liveLocation?: { latitude?: number; longitude?: number };
  distanceToPickupKm?: number;
  etaToPickupMinutes?: number;
  distanceFromDriverKm?: number;
  distanceFromStopKm?: number;
  distanceFromStop?: number;
  distanceKm?: number;
  distance?: number;
  etaMinutes?: number;
  etaMinutesToStop?: number;
  etaToStopMinutes?: number;
  eta?: number;
  boardingOtpVerified?: boolean;
  boardingStatus?: BoardingOtpStatus;
  enteredOtp?: string;
  verifiedAt?: string;
}

export interface LiveRideDetails {
  rideId?: string | number;
  bookingId?: string | number;
  myBookingId?: string | number;
  rideStatus?: string;
  role?: string;
  startTime?: string;
  distanceKm?: number;
  distance?: number;
  etaMinutes?: number;
  eta?: number;
  vehicle?: LiveRideVehicle;
  driver?: LiveRideDriver;
  stops: LiveRideStop[];
  passengers?: LiveRidePassenger[];
  boardingOtp?: string;
  boardingOtpExpiresAt?: string;
  boardingOtpVerified?: boolean;
  boardingOtpStatus?: BoardingOtpStatus;
  enteredOtp?: string;
  verifiedAt?: string;
}

export interface LiveRidePayload {
  rideFound?: boolean;
  ride?: Partial<LiveRideDetails>;
  role?: string;
  distanceKm?: number;
  distance?: number;
  etaMinutes?: number;
  eta?: number;
}

export interface ActiveRideLiveInfo {
  hasActiveRide: boolean;
  rideId?: string;
  role?: ActiveRideRole;
  status?: string;
  message?: string;
  subtitle?: string;
  etaMinutes?: number;
  distanceKm?: number;
  pickupLocation?: string;
  destinationLocation?: string;
  startTime?: string;
  rideDetails?: LiveRideDetails;
}

export interface BoardingOtpPassengerEntry {
  bookingId: string;
  userId: string;
  name: string;
  avatar?: string;
  pickupLocation: string;
  seatCount: number;
  status: BoardingOtpStatus;
  enteredOtp?: string;
  verifiedAt?: string;
}

export interface BoardingOtpResponse {
  rideId?: string | number;
  otp?: string;
  code?: string;
  status?: BoardingOtpStatus;
  verified?: boolean;
  enteredOtp?: string;
  verifiedAt?: string;
  expiresAt?: string;
  attemptsRemaining?: number;
  lockedUntil?: string;
  verifiedCount?: number;
  totalPassengers?: number;
  passengers?: Array<{
    bookingId?: string | number;
    passengerId?: string;
    userId?: string;
    name?: string;
    photoUrl?: string;
    sourceStopName?: string;
    pickupLocation?: string;
    seatCount?: number;
    status?: BoardingOtpStatus | string;
    verified?: boolean;
    enteredOtp?: string;
    verifiedAt?: string;
  }>;
}

export interface VerifyBoardingOtpResponse {
  verified: boolean;
  status?: BoardingOtpStatus;
  enteredOtp?: string;
  verifiedAt?: string;
  attemptsRemaining?: number;
  lockedUntil?: string;
  message?: string;
  payoutStatus?: string;
}
