import { type PendingReviewInfo } from '@/utils/pendingReview';

export interface PendingReviewCardProps {
  review: PendingReviewInfo;
  pendingCount?: number;
  onRatePress: (review: PendingReviewInfo) => void;
  onDismissPress: (rideId: string) => void;
}
