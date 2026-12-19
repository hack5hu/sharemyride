import { type PendingReviewInfo } from '@/utils/pendingReview';

export interface PendingReviewCardProps {
  review: PendingReviewInfo;
  onRatePress: (review: PendingReviewInfo) => void;
  onDismissPress: (rideId: string) => void;
}
