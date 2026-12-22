import { useMemo } from 'react';
import type { RootStackParamList } from '@/navigation/types';
import { type RouteStop } from '@/serviceManager/RideService';
import { formatFullCleanAddress, getShortLocationName } from '@/utils/address';
import { formatDateSafely, formatTimeSafely } from '@/utils/date';

interface SearchStop extends RouteStop {
  id?: number;
  stopName?: string;
}

interface SearchRide {
  id: string;
  stops?: SearchStop[];
  driverName?: string;
  driverPhotoUrl?: string;
  driverRating?: number;
  verified?: boolean;
  vehicleType?: string;
  duration?: string;
}

export const useBookingSummaryDetails = (
  params: RootStackParamList['BookingSummary'],
  searchResults: unknown[] | null,
) => {
  const {
    rideId,
    sourceStopId,
    destinationStopId,
    departureDate = '',
    departureTime = '--:--',
    pickup: paramPickup,
    dropoff: paramDropoff,
    driver: paramDriver,
  } = params;

  const rideRaw = useMemo(
    () => (searchResults as SearchRide[] | null)?.find(r => r.id === rideId),
    [searchResults, rideId],
  );

  const pickupStop = useMemo(() => {
    const stops = rideRaw?.stops || [];

    return stops.find(s => s.id === sourceStopId) || stops[0];
  }, [rideRaw?.stops, sourceStopId]);

  const dropoffStop = useMemo(() => {
    const stops = rideRaw?.stops || [];

    return (
      stops.find(s => s.id === destinationStopId) || stops[stops.length - 1]
    );
  }, [rideRaw?.stops, destinationStopId]);

  const dateLabel = useMemo(() => {
    if (pickupStop?.arrivalTime) {
      return formatDateSafely(
        pickupStop.arrivalTime,
        { weekday: 'long', day: 'numeric', month: 'long' },
        departureDate || 'Today',
        false,
      );
    }

    return departureDate || 'Today';
  }, [departureDate, pickupStop?.arrivalTime]);

  const pickup = useMemo(() => {
    if (paramPickup) return paramPickup;
    const rawAddr = pickupStop?.stopName || pickupStop?.name || 'Pickup';
    const cleanAddr = formatFullCleanAddress(rawAddr);

    return {
      time: pickupStop?.arrivalTime
        ? formatTimeSafely(
            pickupStop.arrivalTime,
            { hour: '2-digit', minute: '2-digit', hour12: false },
            departureTime,
            false,
          )
        : departureTime,
      city: getShortLocationName(cleanAddr || rawAddr),
      address: cleanAddr || rawAddr,
    };
  }, [departureTime, paramPickup, pickupStop]);

  const dropoff = useMemo(() => {
    if (paramDropoff) return paramDropoff;
    const rawAddr = dropoffStop?.stopName || dropoffStop?.name || 'Dropoff';
    const cleanAddr = formatFullCleanAddress(rawAddr);

    return {
      time: dropoffStop?.arrivalTime
        ? formatTimeSafely(
            dropoffStop.arrivalTime,
            { hour: '2-digit', minute: '2-digit', hour12: false },
            '--:--',
            false,
          )
        : '--:--',
      city: getShortLocationName(cleanAddr || rawAddr),
      address: cleanAddr || rawAddr,
    };
  }, [dropoffStop, paramDropoff]);

  const driver = useMemo(
    () =>
      paramDriver || {
        name: rideRaw?.driverName || 'Host',
        avatar:
          rideRaw?.driverPhotoUrl ||
          `https://ui-avatars.com/api/?name=${rideRaw?.driverName || 'H'}`,
        rating:
          rideRaw?.driverRating && rideRaw.driverRating > 0
            ? rideRaw.driverRating
            : 5.0,
        isVerified: Boolean(rideRaw?.verified ?? true),
      },
    [paramDriver, rideRaw],
  );

  return { rideRaw, dateLabel, pickup, dropoff, driver };
};
