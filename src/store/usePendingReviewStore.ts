import { create } from 'zustand';
import {
  dismissPendingReview,
  findAllPendingReviews,
  type PendingReviewInfo,
  type PendingReviewRide,
} from '@/utils/pendingReview';

interface PendingReviewState {
  archiveRides: PendingReviewRide[];
  pendingReviews: PendingReviewInfo[];
  pendingReview: PendingReviewInfo | null;
  pendingCount: number;
  syncFromRides: (rides: PendingReviewRide[]) => void;
  dismissReview: (rideId: string) => void;
  refresh: () => void;
  reset: () => void;
}

const computeState = (rides: PendingReviewRide[]) => {
  const pendingReviews = findAllPendingReviews(rides);

  return {
    pendingReviews,
    pendingReview: pendingReviews[0] ?? null,
    pendingCount: pendingReviews.length,
  };
};

export const usePendingReviewStore = create<PendingReviewState>()(
  (set, get) => ({
    archiveRides: [],
    pendingReviews: [],
    pendingReview: null,
    pendingCount: 0,

    syncFromRides: rides => {
      set({
        archiveRides: rides,
        ...computeState(rides),
      });
    },

    dismissReview: rideId => {
      dismissPendingReview(rideId);
      set(computeState(get().archiveRides));
    },

    refresh: () => {
      set(computeState(get().archiveRides));
    },

    reset: () =>
      set({
        archiveRides: [],
        pendingReviews: [],
        pendingReview: null,
        pendingCount: 0,
      }),
  }),
);
