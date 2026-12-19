const mockStore = new Map<string, string>();

jest.mock('@/utils/storage', () => ({
  storage: {
    getString: jest.fn((key: string) => mockStore.get(key)),
    set: jest.fn((key: string, value: string) => {
      mockStore.set(key, value);
    }),
  },
}));

import {
  DISMISSED_RATINGS_KEY,
  RATED_RIDES_KEY,
  RATED_USERS_KEY,
  ReviewPromptRole,
  dismissPendingReview,
  findAllPendingReviews,
  findPendingReview,
  isRideCompleted,
  isWithinReviewWindow,
  type PendingReviewRide,
} from '../pendingReview';

const NOW = new Date('2026-12-19T12:00:00Z').getTime();
const TWO_DAYS_AGO = '2026-12-17T12:00:00Z';
const SIX_DAYS_AGO = '2026-12-13T12:00:00Z';

describe('pendingReview', () => {
  beforeEach(() => {
    mockStore.clear();
    jest.clearAllMocks();
  });

  it('matches only COMPLETED rides', () => {
    expect(isRideCompleted({ rideStatus: 'COMPLETED' })).toBe(true);
    expect(isRideCompleted({ status: 'completed' })).toBe(true);
    expect(isRideCompleted({ status: 'CANCELLED' })).toBe(false);
    expect(isRideCompleted({ status: 'SCHEDULED' })).toBe(false);
  });

  it('enforces the 5-day review window', () => {
    expect(isWithinReviewWindow({ startTime: TWO_DAYS_AGO }, NOW)).toBe(true);
    expect(isWithinReviewWindow({ startTime: SIX_DAYS_AGO }, NOW)).toBe(false);
    expect(isWithinReviewWindow({}, NOW)).toBe(false);
  });

  it('returns passenger pending review for recent unrated completed ride', () => {
    const rides: PendingReviewRide[] = [
      {
        rideId: 'ride-1',
        role: 'PASSENGER',
        rideStatus: 'COMPLETED',
        startTime: TWO_DAYS_AGO,
        driver: { id: 'drv-1', name: 'Sahil Bansal' },
      },
    ];

    expect(findPendingReview(rides, NOW)).toEqual({
      rideId: 'ride-1',
      isDriver: false,
      role: ReviewPromptRole.PASSENGER,
      placeName: undefined,
      targetUserId: 'drv-1',
      targetUserName: 'Sahil Bansal',
      targetUserAvatar: undefined,
      unratedCount: 1,
    });
  });

  it('skips rides dismissed, rated, old, or already rated on backend', () => {
    const rides: PendingReviewRide[] = [
      {
        rideId: 'old',
        role: 'PASSENGER',
        rideStatus: 'COMPLETED',
        startTime: SIX_DAYS_AGO,
      },
      {
        rideId: 'cancelled',
        role: 'PASSENGER',
        status: 'CANCELLED',
        startTime: TWO_DAYS_AGO,
      },
      {
        rideId: 'backend-rated',
        role: 'PASSENGER',
        rideStatus: 'COMPLETED',
        startTime: TWO_DAYS_AGO,
        hasRated: true,
      },
      {
        rideId: 'local-rated',
        role: 'PASSENGER',
        rideStatus: 'COMPLETED',
        startTime: TWO_DAYS_AGO,
      },
      {
        rideId: 'dismissed',
        role: 'PASSENGER',
        rideStatus: 'COMPLETED',
        startTime: TWO_DAYS_AGO,
      },
    ];

    mockStore.set(RATED_RIDES_KEY, JSON.stringify(['local-rated']));
    mockStore.set(DISMISSED_RATINGS_KEY, JSON.stringify(['dismissed']));

    expect(findPendingReview(rides, NOW)).toBeNull();
  });

  it('skips driver rides with no passengers or all passengers rated', () => {
    const emptyDriverRide: PendingReviewRide = {
      rideId: 'drv-empty',
      role: 'DRIVER',
      rideStatus: 'COMPLETED',
      startTime: TWO_DAYS_AGO,
      bookedSeats: 0,
    };
    const allRatedDriverRide: PendingReviewRide = {
      rideId: 'drv-done',
      role: 'DRIVER',
      rideStatus: 'COMPLETED',
      startTime: TWO_DAYS_AGO,
      passengers: [{ id: 'p-1', hasRated: true }],
    };
    const localRatedPassengerRide: PendingReviewRide = {
      rideId: 'drv-local',
      role: 'DRIVER',
      rideStatus: 'COMPLETED',
      startTime: TWO_DAYS_AGO,
      passengers: [{ id: 'p-2', hasRated: false }],
    };

    mockStore.set(RATED_USERS_KEY, JSON.stringify(['drv-local_p-2']));

    expect(
      findPendingReview(
        [emptyDriverRide, allRatedDriverRide, localRatedPassengerRide],
        NOW,
      ),
    ).toBeNull();
  });

  it('returns driver prompt and hides it after dismissPendingReview', () => {
    const rides: PendingReviewRide[] = [
      {
        rideId: 'drv-1',
        role: 'DRIVER',
        rideStatus: 'COMPLETED',
        startTime: TWO_DAYS_AGO,
        sourceStopName: 'Noida Sector 18, Uttar Pradesh',
        passengers: [{ id: 'p-1', hasRated: false }],
      },
    ];

    expect(findPendingReview(rides, NOW)).toEqual({
      rideId: 'drv-1',
      isDriver: true,
      role: ReviewPromptRole.DRIVER,
      placeName: 'Noida Sector 18',
      targetUserId: undefined,
      targetUserName: undefined,
      targetUserAvatar: undefined,
      unratedCount: 1,
    });

    dismissPendingReview('drv-1');
    expect(findPendingReview(rides, NOW)).toBeNull();
  });

  it('tracks multiple pending rides and scopes rated users per ride', () => {
    const rides: PendingReviewRide[] = [
      {
        rideId: 'drv-10',
        role: 'DRIVER',
        rideStatus: 'COMPLETED',
        startTime: TWO_DAYS_AGO,
        sourceStopName: 'Mathura, UP',
        passengers: [
          { id: 'p-1', hasRated: false },
          { id: 'p-2', hasRated: false },
        ],
      },
      {
        rideId: 'drv-11',
        role: 'DRIVER',
        rideStatus: 'COMPLETED',
        startTime: TWO_DAYS_AGO,
        sourceStopName: 'Noida, UP',
        passengers: [{ id: 'p-1', hasRated: false }],
      },
    ];

    // Rating p-1 on drv-10 leaves p-2 on drv-10 AND p-1 on drv-11 pending
    mockStore.set(RATED_USERS_KEY, JSON.stringify(['drv-10_p-1']));

    const all = findAllPendingReviews(rides, NOW);
    expect(all).toHaveLength(2);
    expect(all[0].rideId).toBe('drv-10');
    expect(all[0].unratedCount).toBe(1);
    expect(all[1].rideId).toBe('drv-11');
    expect(all[1].unratedCount).toBe(1);
  });
});
