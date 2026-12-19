import { useCallback, useRef, useState } from 'react';
import { RideStatus } from '@/constants/enums';
import { useLocale } from '@/constants/localization';
import { useAppNavigation } from '@/hooks/useAppNavigation';
import { RideService } from '@/serviceManager/RideService';
import { Logger } from '@/utils/logger';
import {
  DISMISSED_RATINGS_KEY,
  RATED_RIDES_KEY,
  REVIEW_CHECK_COOLDOWN_MS,
  ReviewPromptRole,
  dismissPendingReview,
  extractRideList,
  findPendingReview,
  getStoredIdList,
  type PendingReviewInfo,
  type PendingReviewPassenger,
} from '@/utils/pendingReview';

export const usePendingReview = () => {
  const { navigate } = useAppNavigation();
  const { rating: tRating } = useLocale();
  const [pendingReview, setPendingReview] =
    useState<PendingReviewInfo | null>(null);
  const lastFetchedAtRef = useRef<number>(0);

  const checkPendingReview = useCallback(async () => {
    setPendingReview(prev => {
      if (!prev) return null;
      const excluded = new Set([
        ...getStoredIdList(DISMISSED_RATINGS_KEY),
        ...getStoredIdList(RATED_RIDES_KEY),
      ]);

      return excluded.has(prev.rideId) ? null : prev;
    });

    const now = Date.now();
    if (now - lastFetchedAtRef.current < REVIEW_CHECK_COOLDOWN_MS) return;
    lastFetchedAtRef.current = now;

    try {
      const response = await RideService.getMyRides(2, 0, 10);
      const rides = extractRideList(response);
      const candidate = findPendingReview(rides, now);
      if (!candidate) {
        setPendingReview(null);

        return;
      }

      if (candidate.isDriver) {
        const match = rides.find(
          r =>
            String(r.rideId ?? r.bookingId ?? r.id ?? r._id ?? '') ===
            candidate.rideId,
        );
        const passengers = match?.passengers || match?.coPassengers;
        if (!Array.isArray(passengers)) {
          const detail = await RideService.getMyRideDetail(candidate.rideId);
          const detailPassengers: PendingReviewPassenger[] =
            detail?.passengers || detail?.coPassengers || [];
          const allDone =
            detailPassengers.length === 0 ||
            detailPassengers.every(p => p.hasRated === true);

          if (allDone) {
            dismissPendingReview(candidate.rideId);
            setPendingReview(null);

            return;
          }
        }
      }

      setPendingReview(candidate);
    } catch (error) {
      Logger.warn('[PendingReview] Failed to check completed rides:', error);
    }
  }, []);

  const handleRateReview = useCallback(
    (review: PendingReviewInfo) => {
      dismissPendingReview(review.rideId);
      setPendingReview(null);

      if (review.isDriver) {
        navigate('RideDetails', {
          rideId: review.rideId,
          status: RideStatus.COMPLETED,
        });

        return;
      }

      navigate('Rating', {
        rideId: review.rideId,
        targetUserId: review.targetUserId || 'driver-1',
        targetUserName: review.targetUserName || tRating.defaultDriverName,
        targetUserRole: ReviewPromptRole.PASSENGER === review.role
          ? 'DRIVER'
          : 'PASSENGER',
        targetUserAvatar: review.targetUserAvatar,
      });
    },
    [navigate, tRating.defaultDriverName],
  );

  const handleDismissReview = useCallback((rideId: string) => {
    dismissPendingReview(rideId);
    setPendingReview(prev => (prev?.rideId === rideId ? null : prev));
  }, []);

  return {
    pendingReview,
    checkPendingReview,
    handleRateReview,
    handleDismissReview,
  };
};
