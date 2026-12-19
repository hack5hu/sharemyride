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
}

export const useUpcomingCheckInRide = () => {
  const { navigate } = useAppNavigation();
  const isCheckInToggleOn = useFeatureToggle(FeatureToggle.RIDE_CHECK_IN);
  const [upcomingRide, setUpcomingRide] = useState<UpcomingCheckInRide | null>(
    null,
  );

  const checkUpcomingRide = useCallback(async () => {
    if (!isCheckInToggleOn) {
      setUpcomingRide(null);

      return;
    }

    try {
      const response = await RideService.getMyRides(1, 0, 10);
      const rides = extractRideList(response) as RawUpcomingRide[];
      const nowMs = Date.now();

      const match = rides.find(ride => {
        const status = String(ride.rideStatus ?? ride.status ?? '').toUpperCase();
        if (TERMINAL_STATUSES.has(status) || !ride.startTime) return false;
        const startMs = new Date(ride.startTime).getTime();
        if (Number.isNaN(startMs)) return false;
        const diffMinutes = (startMs - nowMs) / 60000;

        return diffMinutes <= CHECK_IN_BANNER_WINDOW_MINUTES;
      });

      if (!match) {
        setUpcomingRide(null);

        return;
      }

      const rideId = String(
        match.rideId ?? match.id ?? match.bookingId ?? match._id ?? '',
      );
      if (!rideId) {
        setUpcomingRide(null);

        return;
      }

      const role =
        String(match.role || '').toUpperCase() === CheckInRole.DRIVER
          ? CheckInRole.DRIVER
          : CheckInRole.PASSENGER;

      setUpcomingRide({ rideId, role, startTime: match.startTime });
    } catch (error) {
      Logger.warn('[CheckInBanner] Failed to check upcoming rides:', error);
    }
  }, [isCheckInToggleOn]);

  const handleOpenUpcomingRide = useCallback(() => {
    if (!upcomingRide?.rideId) return;
    navigate('RideCheckIn', { rideId: upcomingRide.rideId });
  }, [navigate, upcomingRide?.rideId]);

  return {
    upcomingRide,
    checkUpcomingRide,
    handleOpenUpcomingRide,
  };
};
