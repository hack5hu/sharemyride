import { type RouteStop } from '@/serviceManager/RideService';
import { type BookSeat } from './types';

export const resolveVehicleSeaterType = (
  passedVehicleType?: string,
  rideVehicleType?: string,
): '5' | '7' => {
  const type = (passedVehicleType || rideVehicleType || '').toUpperCase();

  return type.includes('7') ? '7' : '5';
};

export const computeOccupiedSeats = (
  vehicleType: '5' | '7',
  passedSeats?: BookSeat[],
): Set<string> => {
  const occupied = new Set<string>();
  const availableIds = new Set(
    (passedSeats || []).map(seat => String(seat.seatId)),
  );

  const allIds = vehicleType === '7' ? [2, 3, 4, 5, 6, 7] : [2, 3, 4, 5];
  allIds.forEach(id => {
    if (!availableIds.has(String(id))) {
      occupied.add(String(id));
    }
  });

  (passedSeats || []).forEach(seat => {
    if (!seat.available) {
      occupied.add(String(seat.seatId));
    }
  });

  return occupied;
};

export const formatDepartureDate = (
  passedDate?: string,
  stops?: RouteStop[],
): string => {
  if (passedDate) return passedDate;
  const firstStop = stops?.[0];

  return firstStop?.arrivalTime
    ? new Date(firstStop.arrivalTime).toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
      })
    : '-- ---';
};

export const formatDepartureTime = (
  passedTime?: string,
  stops?: RouteStop[],
): string => {
  if (passedTime) return passedTime;
  const firstStop = stops?.[0];
  if (!firstStop?.arrivalTime) return '--:--';

  return new Date(firstStop.arrivalTime).toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });
};

export const buildSeatPriceMap = (
  passedSeats?: BookSeat[],
): Record<string | number, number> => {
  const priceMap: Record<string | number, number> = {};
  (passedSeats || []).forEach(seat => {
    priceMap[seat.seatId] = seat.price;
  });

  return priceMap;
};
