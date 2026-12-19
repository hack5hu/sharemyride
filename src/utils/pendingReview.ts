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

export const REVIEW_WINDOW_DAYS = 14;
export const REVIEW_WINDOW_MS = REVIEW_WINDOW_DAYS * 24 * 60 * 60 * 1000;
export const REVIEW_CHECK_COOLDOWN_MS = 10 * 60 * 1000;

export const DISMISSED_RATINGS_KEY = 'dismissed_ratings';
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

const hasUnratedTarget = (
  ride: PendingReviewRide,
  rideId: string,
  ratedUsers: string[],
): boolean => {
  if (ride.role === ReviewPromptRole.DRIVER) {
    const passengers = ride.passengers || ride.coPassengers;
    const zeroSeats =
      ride.bookedSeats === 0 ||
      ride.totalBookedSeats === 0 ||
      ride.seatsBooked === 0;
    if (zeroSeats || ride.hasRated === true) return false;
    if (Array.isArray(passengers)) {
      if (passengers.length === 0) return false;

      return passengers.some(passenger => {
        const passengerId = String(
          passenger.id ??
            passenger.userId ??
            passenger.bookingId ??
            passenger.passengerId ??
            '',
        );

        return !(
          passenger.hasRated === true ||
          (passengerId && ratedUsers.includes(passengerId)) ||
          (passengerId && ratedUsers.includes(`${rideId}_${passengerId}`))
        );
      });
    }

    return true;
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
    (driverId ? ratedUsers.includes(driverId) : false) ||
    (driverId ? ratedUsers.includes(`${rideId}_${driverId}`) : false);

  return !alreadyRated;
};

export const toPendingReviewInfo = (
  ride: PendingReviewRide,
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

  return {
    rideId,
    isDriver,
    role: isDriver ? ReviewPromptRole.DRIVER : ReviewPromptRole.PASSENGER,
    placeName: placeName || undefined,
    targetUserId: isDriver ? undefined : String(driverId || ''),
    targetUserName: driverName || undefined,
    targetUserAvatar: driverAvatar || undefined,
  };
};

export const findPendingReview = (
  rides: PendingReviewRide[],
  nowMs: number = Date.now(),
): PendingReviewInfo | null => {
  if (!Array.isArray(rides) || rides.length === 0) return null;

  const excludedIds = new Set([
    ...getStoredIdList(DISMISSED_RATINGS_KEY),
    ...getStoredIdList(RATED_RIDES_KEY),
  ]);
  const ratedUsers = getStoredIdList(RATED_USERS_KEY);

  const match = rides.find(ride => {
    if (!ride || !isRideCompleted(ride)) return false;
    if (!isWithinReviewWindow(ride, nowMs)) return false;

    const rideId = getPendingReviewRideId(ride);
    if (!rideId || excludedIds.has(rideId)) return false;

    return hasUnratedTarget(ride, rideId, ratedUsers);
  });

  return match ? toPendingReviewInfo(match) : null;
};
