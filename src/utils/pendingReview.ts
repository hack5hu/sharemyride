import { RideStatus } from '@/constants/enums';
import { safeParseDate } from '@/utils/date';
import { storage } from '@/utils/storage';
import {
  ReviewPromptRole,
  type PendingReviewInfo,
  type PendingReviewRide,
  type RawMyRidesResponse,
} from './pendingReview.types';

export * from './pendingReview.types';

export const REVIEW_WINDOW_DAYS = 5;
export const REVIEW_WINDOW_MS = REVIEW_WINDOW_DAYS * 24 * 60 * 60 * 1000;
export const REVIEW_CHECK_COOLDOWN_MS = 10 * 60 * 1000;

export const DISMISSED_RATINGS_KEY = 'dismissed_ratings_v2';
export const RATED_RIDES_KEY = 'rated_rides';
export const RATED_USERS_KEY = 'rated_users';

export const getStoredIdList = (key: string): string[] => {
  try {
    const raw = storage.getString(key) || '[]';
    const parsed: unknown = JSON.parse(raw);

    return Array.isArray(parsed) ? parsed.map(item => String(item)) : [];
  } catch {
    return [];
  }
};

export const addStoredId = (key: string, value: string): void => {
  if (!value) return;
  const list = getStoredIdList(key);
  if (list.includes(value)) return;
  list.push(value);
  storage.set(key, JSON.stringify(list));
};

export const dismissPendingReview = (rideId: string): void => {
  addStoredId(DISMISSED_RATINGS_KEY, String(rideId));
};

export const extractRideList = (response: unknown): PendingReviewRide[] => {
  if (Array.isArray(response)) return response as PendingReviewRide[];
  if (!response || typeof response !== 'object') return [];
  const wrapped = response as RawMyRidesResponse;
  if (Array.isArray(wrapped.rides)) return wrapped.rides;
  if (Array.isArray(wrapped.data)) return wrapped.data;
  if (Array.isArray(wrapped.content)) return wrapped.content;

  return [];
};

export const getPendingReviewRideId = (ride: PendingReviewRide): string =>
  String(ride.rideId ?? ride.bookingId ?? ride.id ?? ride._id ?? '');

export const isRideCompleted = (ride: PendingReviewRide): boolean => {
  const rideStatus = String(ride.rideStatus || '').toUpperCase();
  const status = String(ride.status || '').toUpperCase();

  return (
    rideStatus === RideStatus.COMPLETED || status === RideStatus.COMPLETED
  );
};

export const isWithinReviewWindow = (
  ride: PendingReviewRide,
  nowMs: number = Date.now(),
): boolean => {
  const rawDate =
    ride.completedAt ||
    ride.endTime ||
    ride.rideStartTime ||
    ride.startTime ||
    ride.departureDate ||
    ride.requestedAt;

  if (!rawDate) return false;
  const parsed = safeParseDate(rawDate, !rawDate.includes('T'));
  if (!parsed) return false;

  const ageMs = nowMs - parsed.getTime();

  return ageMs >= -24 * 60 * 60 * 1000 && ageMs <= REVIEW_WINDOW_MS;
};

const getUnratedPassengerCount = (
  ride: PendingReviewRide,
  rideId: string,
  ratedUsers: string[],
): number => {
  const passengers = ride.passengers || ride.coPassengers;
  const knownBookedSeats =
    ride.bookedSeats ?? ride.totalBookedSeats ?? ride.seatsBooked;
  const zeroSeats = knownBookedSeats === 0;
  if (zeroSeats || ride.hasRated === true) return 0;
  if (!Array.isArray(passengers)) return 1;
  if (passengers.length === 0) {
    return knownBookedSeats && knownBookedSeats > 0 ? knownBookedSeats : 0;
  }

  return passengers.filter(passenger => {
    const passengerId = String(
      passenger.id ??
        passenger.userId ??
        passenger.bookingId ??
        passenger.passengerId ??
        '',
    );

    const isRated =
      passenger.hasRated === true ||
      Boolean(passengerId && ratedUsers.includes(`${rideId}_${passengerId}`));

    return !isRated;
  }).length;
};

const hasUnratedTarget = (
  ride: PendingReviewRide,
  rideId: string,
  ratedUsers: string[],
): boolean => {
  if (ride.role === ReviewPromptRole.DRIVER) {
    return getUnratedPassengerCount(ride, rideId, ratedUsers) > 0;
  }

  const driverId = String(
    ride.driver?.id ??
      ride.driver?.driverId ??
      ride.driver?.userId ??
      ride.driverId ??
      ride.userId ??
      '',
  );

  const alreadyRated =
    ride.hasRated === true ||
    ride.isRated === true ||
    ride.driver?.hasRated === true ||
    ride.myBooking?.hasRatedDriver === true ||
    Boolean(driverId && ratedUsers.includes(`${rideId}_${driverId}`));

  return !alreadyRated;
};

export const toPendingReviewInfo = (
  ride: PendingReviewRide,
  ratedUsers: string[] = [],
): PendingReviewInfo => {
  const rideId = getPendingReviewRideId(ride);
  const isDriver = ride.role === ReviewPromptRole.DRIVER;
  const driverId =
    ride.driver?.id ??
    ride.driver?.driverId ??
    ride.driver?.userId ??
    ride.driverId ??
    ride.userId;
  const driverName =
    ride.driver?.name || ride.driverName || ride.hostName || ride.name;
  const driverAvatar =
    ride.driver?.photoUrl ||
    ride.driver?.avatar ||
    ride.driverPhotoUrl ||
    ride.photoUrl;
  const placeName = ride.sourceStopName?.split(',')[0]?.trim();
  const unratedCount = isDriver
    ? getUnratedPassengerCount(ride, rideId, ratedUsers)
    : 1;

  return {
    rideId,
    isDriver,
    role: isDriver ? ReviewPromptRole.DRIVER : ReviewPromptRole.PASSENGER,
    placeName: placeName || undefined,
    targetUserId: isDriver ? undefined : String(driverId || ''),
    targetUserName: driverName || undefined,
    targetUserAvatar: driverAvatar || undefined,
    unratedCount,
  };
};

export const findAllPendingReviews = (
  rides: PendingReviewRide[],
  nowMs: number = Date.now(),
): PendingReviewInfo[] => {
  if (!Array.isArray(rides) || rides.length === 0) return [];

  const dismissedIds = new Set(getStoredIdList(DISMISSED_RATINGS_KEY));
  const ratedRideIds = new Set(getStoredIdList(RATED_RIDES_KEY));
  const ratedUsers = getStoredIdList(RATED_USERS_KEY);

  return rides
    .filter(ride => {
      if (!ride || !isRideCompleted(ride)) return false;
      if (!isWithinReviewWindow(ride, nowMs)) return false;

      const rideId = getPendingReviewRideId(ride);
      if (!rideId || dismissedIds.has(rideId)) return false;
      if (ride.role !== ReviewPromptRole.DRIVER && ratedRideIds.has(rideId)) {
        return false;
      }

      return hasUnratedTarget(ride, rideId, ratedUsers);
    })
    .map(ride => toPendingReviewInfo(ride, ratedUsers));
};

export const findPendingReview = (
  rides: PendingReviewRide[],
  nowMs: number = Date.now(),
): PendingReviewInfo | null => findAllPendingReviews(rides, nowMs)[0] ?? null;
