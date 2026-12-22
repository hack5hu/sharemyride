import { en } from '@/constants/localization/en';
import { formatSeats, formatSegment } from '../passengerFormatting';

const positions = en.bookingConfirmed.seatPositions;

test('omits unavailable seat assignments', () => {
  expect(formatSeats({ name: 'Alex', seatId: [] }, positions)).toBeUndefined();
  expect(
    formatSeats({ name: 'Alex', seatNames: ['N/A'] }, positions),
  ).toBeUndefined();
  expect(
    formatSeats({ name: 'Alex', seatIds: ['N/A'] }, positions),
  ).toBeUndefined();
});

test('keeps assigned seats and formats seat IDs for the vehicle', () => {
  expect(formatSeats({ name: 'Alex', seatNames: ['Front'] }, positions)).toBe(
    'Front',
  );
  expect(
    formatSeats({ name: 'Alex', seatIds: [4] }, positions, 'CAR_7_SEATER'),
  ).toBe(positions.middleCenter);
  expect(
    formatSeats({ name: 'Alex', seatIds: [4] }, positions, 'CAR_5_SEATER'),
  ).toBe(positions.backCenter);
});

test('formats routes and omits missing segments', () => {
  expect(formatSegment()).toBeUndefined();
  expect(formatSegment('Dholi Pyau -> Gurugram')).toBe('Dholi Pyau → Gurugram');
});
