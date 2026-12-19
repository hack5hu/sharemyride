import { BoardingOtpStatus } from '@/constants/enums';
import type {
  BoardingOtpPassengerEntry,
  BoardingOtpResponse,
  LiveRideDetails,
} from './liveRideTypes';

export const normalizeOtpStatus = (
  rawStatus?: string,
  verified?: boolean,
): BoardingOtpStatus => {
  if (verified) return BoardingOtpStatus.VERIFIED;
  const upper = String(rawStatus || '').toUpperCase();
  const matched = Object.values(BoardingOtpStatus).find(s => s === upper);

  return matched ?? BoardingOtpStatus.PENDING;
};

export const buildBoardingOtpPassengers = (
  rideDetails?: LiveRideDetails,
  otpResponse?: BoardingOtpResponse | null,
): BoardingOtpPassengerEntry[] => {
  const otpByBooking = new Map<
    string,
    NonNullable<BoardingOtpResponse['passengers']>[number]
  >();
  const otpByUser = new Map<
    string,
    NonNullable<BoardingOtpResponse['passengers']>[number]
  >();

  otpResponse?.passengers?.forEach(entry => {
    if (entry.bookingId !== undefined) {
      otpByBooking.set(String(entry.bookingId), entry);
    }
    const uid = entry.userId || entry.passengerId;
    if (uid) {
      otpByUser.set(String(uid), entry);
    }
  });

  if (rideDetails?.passengers && rideDetails.passengers.length > 0) {
    return rideDetails.passengers.map((p, index) => {
      const bookingId = String(p.bookingId ?? p.passengerId ?? p.userId ?? index);
      const userId = String(p.passengerId ?? p.userId ?? bookingId);
      const overlay = otpByBooking.get(bookingId) ?? otpByUser.get(userId);
      const isVerified = Boolean(overlay?.verified ?? p.boardingOtpVerified);

      return {
        bookingId,
        userId,
        name: overlay?.name || p.name || 'Passenger',
        avatar: overlay?.photoUrl || p.photoUrl,
        pickupLocation:
          overlay?.pickupLocation ||
          overlay?.sourceStopName ||
          p.sourceStopName ||
          '',
        seatCount:
          overlay?.seatCount ||
          p.seatCount ||
          p.seats ||
          p.seatIds?.length ||
          1,
        status: normalizeOtpStatus(
          overlay?.status ?? p.boardingStatus,
          isVerified,
        ),
        enteredOtp: overlay?.enteredOtp ?? p.enteredOtp,
        verifiedAt: overlay?.verifiedAt ?? p.verifiedAt,
      };
    });
  }

  return (otpResponse?.passengers ?? []).map((entry, index) => {
    const bookingId = String(entry.bookingId ?? entry.userId ?? index);
    const userId = String(entry.userId ?? entry.passengerId ?? bookingId);

    return {
      bookingId,
      userId,
      name: entry.name || 'Passenger',
      avatar: entry.photoUrl,
      pickupLocation: entry.pickupLocation || entry.sourceStopName || '',
      seatCount: entry.seatCount || 1,
      status: normalizeOtpStatus(entry.status, entry.verified),
      enteredOtp: entry.enteredOtp,
      verifiedAt: entry.verifiedAt,
    };
  });
};

export const resolvePassengerBookingId = (
  rideDetails?: LiveRideDetails,
  currentUserId?: string,
): string | undefined => {
  if (rideDetails?.myBookingId !== undefined) {
    return String(rideDetails.myBookingId);
  }
  if (rideDetails?.bookingId !== undefined) {
    return String(rideDetails.bookingId);
  }
  if (currentUserId && rideDetails?.passengers) {
    const match = rideDetails.passengers.find(
      p => String(p.passengerId ?? p.userId ?? '') === String(currentUserId),
    );
    if (match?.bookingId !== undefined) {
      return String(match.bookingId);
    }
  }
  const firstBookingId = rideDetails?.passengers?.[0]?.bookingId;

  return firstBookingId !== undefined ? String(firstBookingId) : undefined;
};
