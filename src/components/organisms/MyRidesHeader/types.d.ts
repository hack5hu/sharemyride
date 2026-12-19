import { type PendingReviewInfo } from '@/utils/pendingReview';

export type MyRidesTab = 'requests' | 'upcoming' | 'drafts' | 'archive';

export interface MyRidesHeaderProps {
  activeTab: MyRidesTab;
  onTabChange: (tab: MyRidesTab) => void;
  onMenuPress: () => void;
  onProfilePress: () => void;
  userAvatarUri: string;
  hasRequests?: boolean;
  pendingReviewCount?: number;
  pendingReview?: PendingReviewInfo | null;
  onRateReview?: (review: PendingReviewInfo) => void;
  onDismissReview?: (rideId: string) => void;
}
