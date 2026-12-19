import { LiveRideStatus } from '@/constants/liveLocation';
import { ActiveRideRole } from '@/navigation/types.d';
import type { ActiveRideLiveInfo } from '@/store/liveRideTypes';

export const BOARDING_WINDOW_MINUTES = 30;

const TERMINAL_STATUSES = new Set<string>([
  LiveRideStatus.COMPLETED,
  LiveRideStatus.CANCELLED,
  LiveRideStatus.REJECTED,
]);

const ACTIVE_STATUSES = new Set<string>([
  LiveRideStatus.STARTED,
  LiveRideStatus.ACTIVE,
]);

const ALLOWED_ROLES = new Set<ActiveRideRole>([
  ActiveRideRole.DRIVER,
  ActiveRideRole.PASSENGER,
]);

export const isWithinBoardingWindow = (
  startTime?: string,
  status?: string,
  nowMs: number = Date.now(),
): boolean => {
  const normalizedStatus = (status || '').toUpperCase();
  if (TERMINAL_STATUSES.has(normalizedStatus)) {
    return false;
  }

  if (ACTIVE_STATUSES.has(normalizedStatus)) {
    return true;
  }

  if (!startTime) {
    return false;
  }

  const startMs = new Date(startTime).getTime();
  if (Number.isNaN(startMs)) {
    return false;
  }

  const diffMinutes = (startMs - nowMs) / 60000;

  return diffMinutes <= BOARDING_WINDOW_MINUTES;
};

export const isBoardingRideEligible = (
  ride: ActiveRideLiveInfo | null,
  nowMs: number = Date.now(),
): boolean => {
  if (!ride?.rideId || !ride.role || !ALLOWED_ROLES.has(ride.role)) {
    return false;
  }

  const status = (ride.status || '').toUpperCase();
  if (!status || TERMINAL_STATUSES.has(status)) {
    return false;
  }

  return isWithinBoardingWindow(ride.startTime, status, nowMs);
};
