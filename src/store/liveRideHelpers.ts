import { LiveRideStatus } from '@/constants/liveLocation';
import { ActiveRideRole } from '@/navigation/types.d';
import type { ActiveRideLiveInfo, LiveRidePayload } from './liveRideTypes';

export {
  buildBoardingOtpPassengers,
  normalizeOtpStatus,
  resolvePassengerBookingId,
} from './boardingOtpHelpers';

export const sanitizeMetric = (
  val: number | null | undefined,
): number | undefined => {
  if (val === null || val === undefined || Number.isNaN(Number(val))) {
    return undefined;
  }
  const num = Number(val);

  return num < 0 ? undefined : num;
};

export const computeDynamicSubtitle = (
  etaMinutes: number | undefined | null,
  distanceKm: number | undefined | null,
  startTime?: string,
): string | undefined => {
  if (etaMinutes !== undefined && etaMinutes !== null) {
    const distPart =
      distanceKm !== undefined &&
      distanceKm !== null &&
      Number(distanceKm) > 0
        ? ` • ${Number(distanceKm).toFixed(1)} km`
        : '';

    return `${etaMinutes} mins away${distPart}`;
  }

  if (!startTime) return undefined;

  const startDate = new Date(startTime);
  if (Number.isNaN(startDate.getTime())) return undefined;

  const diffMinutes = Math.round((startDate.getTime() - Date.now()) / 60000);
  const formattedTime = startDate.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });

  if (diffMinutes > 0 && diffMinutes <= 60) {
    return `Starts in ${diffMinutes} mins • ${formattedTime}`;
  }
  if (diffMinutes > 60 && diffMinutes < 1440) {
    const hours = Math.floor(diffMinutes / 60);
    const mins = diffMinutes % 60;

    return `Starts in ${hours}h ${mins > 0 ? `${mins}m ` : ''}• ${formattedTime}`;
  }

  return `Scheduled for ${formattedTime}`;
};

export const parseLiveRidePayload = (
  data: LiveRidePayload,
): ActiveRideLiveInfo | null => {
  if (!data || !data.rideFound || !data.ride) return null;

  const role = Object.values(ActiveRideRole).find(
    value => value === String(data.role || data.ride?.role || '').toUpperCase(),
  );

  const firstPassenger = data.ride.passengers?.[0];
  const distanceKm = sanitizeMetric(
    data.distanceKm ??
      data.distance ??
      data.ride.distanceKm ??
      data.ride.distance ??
      firstPassenger?.distanceFromDriverKm ??
      firstPassenger?.distanceKm ??
      firstPassenger?.distance,
  );

  let etaMinutes = sanitizeMetric(
    data.etaMinutes ??
      data.eta ??
      data.ride.etaMinutes ??
      data.ride.eta ??
      firstPassenger?.etaMinutes ??
      firstPassenger?.eta,
  );

  if (etaMinutes === undefined && data.ride.startTime) {
    const startMs = new Date(data.ride.startTime).getTime();
    if (!Number.isNaN(startMs)) {
      const diff = Math.max(0, Math.round((startMs - Date.now()) / 60000));
      etaMinutes = diff > 0 ? diff : undefined;
    }
  }

  return {
    hasActiveRide: true,
    rideId: data.ride.rideId ? String(data.ride.rideId) : undefined,
    role,
    status: data.ride.rideStatus || LiveRideStatus.CREATED,
    etaMinutes,
    distanceKm,
    subtitle: computeDynamicSubtitle(etaMinutes, distanceKm, data.ride.startTime),
    startTime: data.ride.startTime,
    rideDetails: { ...data.ride, stops: data.ride.stops ?? [] },
  };
};
