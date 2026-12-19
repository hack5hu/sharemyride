import { useMemo } from 'react';
import type {
  DriverVehicleInfo,
  GroupedStop,
  NextStopInfo,
} from '@/components/templates/ActiveRideDriverTemplate';
import type {
  DriverDetails,
  PassengerTimelineItem,
} from '@/components/templates/ActiveRidePassengerTemplate';
import { useLocale } from '@/constants/localization';
import type { ActiveRideLiveInfo } from '@/store/liveRideTypes';
import { getReadableColorName } from './activeRideHelpers';
import { buildGroupedStops } from './groupedStopsHelper';

export const useActiveRideViewData = (
  activeRide: ActiveRideLiveInfo | null,
) => {
  const { activeRideDriver: tDriver } = useLocale();
  const rideDetails = activeRide?.rideDetails;

  const groupedStops = useMemo<GroupedStop[]>(
    () => buildGroupedStops(rideDetails, activeRide),
    [rideDetails, activeRide],
  );

  const nextStop = useMemo<NextStopInfo>(() => {
    if (groupedStops.length > 0 && groupedStops[0].passengers.length > 0) {
      const nextPassengerId = groupedStops[0].passengers[0].userId;
      const nextPassenger = rideDetails?.passengers?.find(
        p => String(p.passengerId ?? p.userId ?? '') === nextPassengerId,
      );
      const rawDist =
        nextPassenger?.distanceToPickupKm ??
        nextPassenger?.distanceFromDriverKm ??
        activeRide?.distanceKm;
      const rawEta =
        nextPassenger?.etaToPickupMinutes ??
        nextPassenger?.etaMinutes ??
        activeRide?.etaMinutes;

      return {
        passengerName: groupedStops[0].passengers[0].passengerName,
        distanceKm:
          rawDist !== null && rawDist !== undefined ? Number(rawDist) : 0,
        etaMinutes:
          rawEta !== null && rawEta !== undefined ? Number(rawEta) : 0,
      };
    }

    return {
      passengerName: tDriver.defaultDestination,
      distanceKm: activeRide?.distanceKm || 0,
      etaMinutes: activeRide?.etaMinutes || 0,
    };
  }, [activeRide, groupedStops, rideDetails?.passengers, tDriver.defaultDestination]);

  const vehicleInfo = useMemo<DriverVehicleInfo>(() => {
    const v = rideDetails?.vehicle;
    const plate =
      v?.vehicleNumber ||
      v?.numberPlate ||
      v?.licensePlate ||
      v?.registrationNumber ||
      v?.number;

    return {
      company: v?.company?.trim() || '',
      model: v?.model?.trim() || '',
      licensePlate: plate,
      vehicleNumber: plate,
      color: getReadableColorName(v?.color),
      fuelType: v?.fuelType,
      batteryPercentage:
        v?.batteryPercentage !== undefined
          ? Number(v.batteryPercentage)
          : undefined,
      type: v?.type
        ? v.type.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase())
        : undefined,
    };
  }, [rideDetails?.vehicle]);

  const driverDetails = useMemo<DriverDetails>(() => {
    const d = rideDetails?.driver;
    const v = rideDetails?.vehicle;

    return {
      id: d?.id || '',
      name: d?.name || '',
      avatar: d?.photoUrl,
      rating: d?.rating || 0,
      vehicleModel: v ? `${v.company || ''} ${v.model || ''}`.trim() : '',
      phone: d?.phoneNumber,
    };
  }, [rideDetails]);

  const passengerTimeline = useMemo<PassengerTimelineItem[]>(() => {
    if (!rideDetails?.stops) return [];

    return rideDetails.stops.map((stop, index) => ({
      id: `tl-${stop.id ?? index}`,
      title: stop.stopName || stop.name || '',
      subtitle: stop.arrivalTime
        ? new Date(stop.arrivalTime).toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit',
          })
        : '',
      isPending: true,
      isFinalDestination: index === rideDetails.stops.length - 1,
      lat: stop.lat ?? stop.latitude,
      lon: stop.lon ?? stop.lng ?? stop.longitude,
    }));
  }, [rideDetails?.stops]);

  return {
    groupedStops,
    nextStop,
    vehicleInfo,
    driverDetails,
    passengerTimeline,
    nextStopName:
      rideDetails?.stops?.[0]?.stopName?.trim() ||
      rideDetails?.stops?.[0]?.name?.trim() ||
      '',
    nextStopLat:
      rideDetails?.stops?.[0]?.lat ?? rideDetails?.stops?.[0]?.latitude,
    nextStopLon:
      rideDetails?.stops?.[0]?.lon ??
      rideDetails?.stops?.[0]?.lng ??
      rideDetails?.stops?.[0]?.longitude,
  };
};
