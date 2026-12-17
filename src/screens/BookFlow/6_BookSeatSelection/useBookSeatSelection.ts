import { useCallback, useMemo, useState } from 'react';
import {
  FIVE_SEATER_ROWS,
  SEVEN_SEATER_ROWS,
} from '@/components/organisms/CarFloorPlan/seatConfig';
import { useAppNavigation } from '@/hooks/useAppNavigation';
import { type RouteStop } from '@/serviceManager/RideService';
import { useBookRideStore } from '@/store/useBookRideStore';
import {
  buildSeatPriceMap,
  computeOccupiedSeats,
  formatDepartureDate,
  formatDepartureTime,
  resolveVehicleSeaterType,
} from './seatSelectionHelpers';
import { type BookSeat, type Passenger } from './types';

interface SearchRideItem {
  id: string;
  vehicleType?: string;
  stops?: RouteStop[];
  driverName?: string;
  vehicleRegistration?: string;
}

export const useBookSeatSelection = (
  rideId: string,
  sourceStopId?: number,
  destinationStopId?: number,
  passedSeats?: BookSeat[],
  passedPassengers?: Passenger[],
  passedVehicleType?: string,
  passedDate?: string,
  passedTime?: string,
) => {
  const { navigate, goBack } = useAppNavigation();
  const searchResults = useBookRideStore(state => state.searchResults);
  const [selectedSeats, setSelectedSeats] = useState<Set<string | number>>(
    new Set(),
  );

  const rideRaw = useMemo(
    () =>
      (searchResults as SearchRideItem[] | null)?.find(r => r.id === rideId),
    [searchResults, rideId],
  );

  const vehicleType = useMemo(
    () => resolveVehicleSeaterType(passedVehicleType, rideRaw?.vehicleType),
    [passedVehicleType, rideRaw?.vehicleType],
  );

  const occupiedSeats = useMemo(
    () => computeOccupiedSeats(vehicleType, passedSeats),
    [passedSeats, vehicleType],
  );

  const departureDate = useMemo(
    () => formatDepartureDate(passedDate, rideRaw?.stops),
    [rideRaw?.stops, passedDate],
  );

  const departureTime = useMemo(
    () => formatDepartureTime(passedTime, rideRaw?.stops),
    [rideRaw?.stops, passedTime],
  );

  const prices = useMemo(() => buildSeatPriceMap(passedSeats), [passedSeats]);

  const totalPrice: number = useMemo(() => {
    let total = 0;
    selectedSeats.forEach(id => {
      total += prices[id] || 0;
    });

    return total;
  }, [selectedSeats, prices]);

  const toggleSeat = useCallback(
    (id: string | number) => {
      if (id === 'driver' || occupiedSeats.has(String(id))) return;
      setSelectedSeats(prev => {
        const next = new Set(prev);
        if (next.has(id)) {
          next.delete(id);
        } else {
          next.add(id);
        }

        return next;
      });
    },
    [occupiedSeats],
  );

  const handleBack = useCallback(() => goBack(), [goBack]);

  const resolvedVehicleType =
    passedVehicleType ||
    rideRaw?.vehicleType ||
    (vehicleType === '7' ? 'CAR_7_SEATER' : 'CAR_5_SEATER');

  const handleConfirm = useCallback(() => {
    if (selectedSeats.size === 0) return;
    navigate('BookingSummary', {
      rideId,
      sourceStopId,
      destinationStopId,
      selectedSeatIds: Array.from(selectedSeats).map(Number),
      totalPrice,
      vehicleType: resolvedVehicleType,
      departureDate,
      departureTime,
    });
  }, [
    departureDate,
    departureTime,
    destinationStopId,
    navigate,
    resolvedVehicleType,
    rideId,
    selectedSeats,
    sourceStopId,
    totalPrice,
  ]);

  return {
    rows: vehicleType === '7' ? SEVEN_SEATER_ROWS : FIVE_SEATER_ROWS,
    selectedSeats,
    occupiedSeats,
    prices,
    totalPrice,
    seatCount: selectedSeats.size,
    toggleSeat,
    handleBack,
    handleConfirm,
    driverName: rideRaw?.driverName ?? 'Host',
    vehicleRegistration: rideRaw?.vehicleRegistration ?? '',
    vehicleType,
    departureDate,
    departureTime,
    passengers: passedPassengers || [],
    isBooking: false,
  };
};
