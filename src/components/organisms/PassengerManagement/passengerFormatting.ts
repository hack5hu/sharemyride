import { type Translations } from '@/constants/localization';
import { getCityName, getShortLocationName } from '@/utils/address';
import { type Passenger } from './types';

export const formatSegment = (segment?: string): string | undefined => {
  if (!segment) return undefined;
  const parts = segment.split(/→|->/);

  return parts
    .map(part => getCityName(part.trim()) || getShortLocationName(part.trim()))
    .filter(Boolean)
    .join(' → ');
};

enum VehicleSeatLayout {
  SevenSeater = 'CAR_7_SEATER',
}

const formatSeat = (
  seatId: string | number,
  positions: Translations['bookingConfirmed']['seatPositions'],
  isSevenSeater: boolean,
): string => {
  const id = String(seatId).trim().toUpperCase();
  switch (id) {
    case '1':
    case 'DRIVER':
      return positions.driver;
    case '2':
    case '1A':
      return positions.frontPassenger;
    case '3':
    case '2A':
      return positions.middleLeft;
    case '4':
    case '2B':
      return isSevenSeater ? positions.middleCenter : positions.backCenter;
    case '5':
    case '2C':
      return isSevenSeater ? positions.middleRight : positions.backRight;
    case '6':
    case '3A':
      return positions.backLeft;
    case '7':
    case '3B':
      return isSevenSeater
        ? positions.backCenter
        : positions.defaultSeat.replace('{id}', id);
    case '3C':
      return positions.backRight;
    default:
      return positions.defaultSeat.replace('{id}', id);
  }
};

export const formatSeats = (
  passenger: Passenger,
  positions: Translations['bookingConfirmed']['seatPositions'],
  vehicleType?: string,
): string | undefined => {
  const names = passenger.seatNames?.filter(
    name => name.trim() && name.trim().toUpperCase() !== 'N/A',
  );
  if (names?.length) return names.join(', ');
  const ids = passenger.seatIds?.length
    ? passenger.seatIds
    : passenger.seatId || [];
  const seats = ids
    .filter(id => String(id).trim() && String(id).toUpperCase() !== 'N/A')
    .map(id =>
      formatSeat(id, positions, vehicleType === VehicleSeatLayout.SevenSeater),
    );

  return seats.length ? seats.join(', ') : undefined;
};
