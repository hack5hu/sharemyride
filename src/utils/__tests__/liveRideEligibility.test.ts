import { BoardingOtpStatus } from '@/constants/enums';
import { LiveRideStatus } from '@/constants/liveLocation';
import { ActiveRideRole } from '@/navigation/types.d';
import {
  buildBoardingOtpPassengers,
  normalizeOtpStatus,
  resolvePassengerBookingId,
} from '@/store/liveRideHelpers';
import {
  BOARDING_WINDOW_MINUTES,
  isBoardingRideEligible,
  isWithinBoardingWindow,
} from '../liveRideEligibility';

describe('liveRideEligibility', () => {
  const now = new Date('2026-12-20T10:00:00.000Z').getTime();

  it('allows rides starting within 30 minutes', () => {
    const startIn25Min = new Date(now + 25 * 60000).toISOString();
    expect(isWithinBoardingWindow(startIn25Min, LiveRideStatus.CONFIRMED, now)).toBe(true);
  });

  it('blocks rides starting more than 30 minutes away', () => {
    const startIn31Min = new Date(now + (BOARDING_WINDOW_MINUTES + 1) * 60000).toISOString();
    expect(isWithinBoardingWindow(startIn31Min, LiveRideStatus.CONFIRMED, now)).toBe(false);
  });

  it('always allows STARTED and ACTIVE rides and blocks terminal rides', () => {
    const startLater = new Date(now + 120 * 60000).toISOString();
    expect(isWithinBoardingWindow(startLater, LiveRideStatus.STARTED, now)).toBe(true);
    expect(isWithinBoardingWindow(startLater, LiveRideStatus.ACTIVE, now)).toBe(true);
    expect(isWithinBoardingWindow(startLater, LiveRideStatus.COMPLETED, now)).toBe(false);
    expect(isWithinBoardingWindow(startLater, LiveRideStatus.CANCELLED, now)).toBe(false);
  });

  it('validates role and rideId in isBoardingRideEligible', () => {
    const startIn10Min = new Date(now + 10 * 60000).toISOString();
    expect(
      isBoardingRideEligible(
        {
          hasActiveRide: true,
          rideId: 'ride-1',
          role: ActiveRideRole.DRIVER,
          status: LiveRideStatus.CONFIRMED,
          startTime: startIn10Min,
        },
        now,
      ),
    ).toBe(true);
    expect(
      isBoardingRideEligible(
        {
          hasActiveRide: true,
          rideId: undefined,
          role: ActiveRideRole.PASSENGER,
          status: LiveRideStatus.CONFIRMED,
          startTime: startIn10Min,
        },
        now,
      ),
    ).toBe(false);
  });
});

describe('liveRideHelpers OTP merging', () => {
  it('merges entered OTP status onto ride passengers', () => {
    const merged = buildBoardingOtpPassengers(
      {
        stops: [],
        passengers: [
          {
            bookingId: 'b1',
            passengerId: 'u1',
            name: 'Ritik',
            sourceStopName: 'Rajiv Chowk',
            seatCount: 1,
          },
          {
            bookingId: 'b2',
            passengerId: 'u2',
            name: 'Priya',
            sourceStopName: 'Noida 18',
            seatCount: 2,
          },
        ],
      },
      {
        otp: '482',
        passengers: [
          {
            bookingId: 'b1',
            verified: true,
            status: BoardingOtpStatus.VERIFIED,
            enteredOtp: '482',
            verifiedAt: '2026-12-20T09:50:00.000Z',
          },
          {
            bookingId: 'b2',
            verified: false,
            status: BoardingOtpStatus.INVALID,
            enteredOtp: '419',
          },
        ],
      },
    );

    expect(merged).toHaveLength(2);
    expect(merged[0].status).toBe(BoardingOtpStatus.VERIFIED);
    expect(merged[0].enteredOtp).toBe('482');
    expect(merged[1].status).toBe(BoardingOtpStatus.INVALID);
    expect(merged[1].enteredOtp).toBe('419');
  });

  it('normalizes unknown statuses to PENDING and resolves bookingId', () => {
    expect(normalizeOtpStatus('UNKNOWN', false)).toBe(BoardingOtpStatus.PENDING);
    expect(normalizeOtpStatus('PENDING', true)).toBe(BoardingOtpStatus.VERIFIED);
    expect(
      resolvePassengerBookingId(
        {
          stops: [],
          passengers: [
            { bookingId: '101', passengerId: 'u-a' },
            { bookingId: '102', passengerId: 'u-b' },
          ],
        },
        'u-b',
      ),
    ).toBe('102');
  });
});
