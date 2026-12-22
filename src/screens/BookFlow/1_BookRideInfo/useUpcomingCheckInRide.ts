import { useCallback, useState } from 'react';
import { FeatureToggle } from '@/config/featureToggles';
import { CheckInRole, RideStatus } from '@/constants/enums';
import { useAppNavigation } from '@/hooks/useAppNavigation';
import { useFeatureToggle } from '@/hooks/useFeatureToggle';
import { RideService } from '@/serviceManager/RideService';
import { Logger } from '@/utils/logger';
import { extractRideList } from '@/utils/pendingReview';

const CHECK_IN_BANNER_WINDOW_MINUTES = 30;
const TERMINAL_STATUSES = new Set<string>([
  RideStatus.COMPLETED,
  RideStatus.CANCELLED,
  'REJECTED',
]);

export interface UpcomingCheckInRide {
  rideId: string;
  role: CheckInRole;
  startTime?: string;
  routeLabel?: string;
}

interface RawUpcomingRide {
  rideId?: string | number;
  bookingId?: string | number;
  id?: string | number;
  _id?: string;
  role?: string;
  status?: string;
  rideStatus?: string;
  startTime?: string;
  sourceStopName?: string;
  destinationStopName?: string;
}

const buildRouteLabel = (ride: RawUpcomingRide): string | undefined => {
  const from = ride.sourceStopName?.split(',')[0]?.trim();
  const to = ride.destinationStopName?.split(',')[0]?.trim();
  if (from && to) return `${from} → ${to}`;

  return from || to || undefined;
};

export const useUpcomingCheckInRide = () => {
  const { navigate } = useAppNavigation();
  const isCheckInToggleOn = useFeatureToggle(FeatureToggle.RIDE_CHECK_IN);
  const [upcomingRides, setUpcomingRides] = useState<UpcomingCheckInRide[]>([]);

  const checkUpcomingRide = useCallback(async () => {
    if (!isCheckInToggleOn) {
      setUpcomingRides([]);

      return;
    }

    try {
      const response = await RideService.getMyRides(1, 0, 10);
      const rides = extractRideList(response) as RawUpcomingRide[];
      const nowMs = Date.now();

      const matches = rides
        .filter(ride => {
          const status = String(
            ride.rideStatus ?? ride.status ?? '',
          ).toUpperCase();
          if (TERMINAL_STATUSES.has(status) || !ride.startTime) return false;
          const startMs = new Date(ride.startTime).getTime();
          if (Number.isNaN(startMs)) return false;
          const diffMinutes = (startMs - nowMs) / 60000;

          return diffMinutes <= CHECK_IN_BANNER_WINDOW_MINUTES;
        })
        .sort((a, b) => {
          const timeA = new Date(a.startTime || 0).getTime();
          const timeB = new Date(b.startTime || 0).getTime();

          return timeA - timeB;
        })
        .reduce<UpcomingCheckInRide[]>((acc, match) => {
          const rideId = String(
            match.rideId ?? match.id ?? match.bookingId ?? match._id ?? '',
          );
          if (!rideId || acc.some(item => item.rideId === rideId)) return acc;

          const role =
            String(match.role || '').toUpperCase() === CheckInRole.DRIVER
              ? CheckInRole.DRIVER
              : CheckInRole.PASSENGER;

          acc.push({
            rideId,
            role,
            startTime: match.startTime,
            routeLabel: buildRouteLabel(match),
          });

          return acc;
        }, []);

      setUpcomingRides(matches);
    } catch (error) {
      Logger.warn('[CheckInBanner] Failed to check upcoming rides:', error);
    }
  }, [isCheckInToggleOn]);

  const handleOpenUpcomingRide = useCallback(
    (rideId?: string) => {
      const targetId = rideId || upcomingRides[0]?.rideId;
      if (!targetId) return;
      navigate('RideCheckIn', { rideId: targetId });
    },
    [navigate, upcomingRides],
  );

  return {
    upcomingRides,
    upcomingRide: upcomingRides[0] ?? null,
    checkUpcomingRide,
    handleOpenUpcomingRide,
  };
};
