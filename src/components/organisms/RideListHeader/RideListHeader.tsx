import React from 'react';
import { SectionHeader } from '@/components/atoms/SectionHeader';
import { PendingReviewCard } from '@/components/molecules/PendingReviewCard';
import { type MyRidesTab } from '@/components/organisms/MyRidesHeader/types.d';
import { useTranslation } from '@/hooks/useTranslation';
import { type RideListItem } from '@/screens/MyRideFlow/1_MyRides/types.d';
import { type PendingReviewInfo } from '@/utils/pendingReview';
import { Container } from './RideListHeader.styles';

export type { PendingReviewInfo };

interface RideListHeaderProps {
  activeTab: MyRidesTab;
  draftsCount: number;
  onClearDrafts: () => void;
  requests?: RideListItem[];
  pendingReview?: PendingReviewInfo | null;
  onRatePress?: (review: PendingReviewInfo) => void;
  onDismissReview?: (rideId: string) => void;
}

export const RideListHeader: React.FC<RideListHeaderProps> = React.memo(
  ({
    activeTab,
    draftsCount,
    onClearDrafts,
    requests = [],
    pendingReview,
    onRatePress,
    onDismissReview,
  }) => {
    const { t } = useTranslation();

    return (
      <Container>
        {activeTab === 'archive' &&
          !!pendingReview &&
          !!onRatePress &&
          !!onDismissReview && (
            <PendingReviewCard
              review={pendingReview}
              onRatePress={onRatePress}
              onDismissPress={onDismissReview}
            />
          )}

        {activeTab === 'requests' && requests.length > 0 && (
          <SectionHeader
            title={t('myRides.newRequestsTitle')}
            badgeLabel={t('myRides.pendingBadge', {
              count: requests.length,
            })}
          />
        )}

        {activeTab === 'upcoming' && (
          <SectionHeader title={t('myRides.publishedRidesTitle')} />
        )}

        {activeTab === 'drafts' && (
          <SectionHeader
            title={t('myRides.draftsTitle')}
            actionLabel={draftsCount > 0 ? t('myRides.clearAll') : undefined}
            onActionPress={onClearDrafts}
          />
        )}

        {activeTab === 'archive' && (
          <SectionHeader title={t('myRides.completedTitle')} />
        )}
      </Container>
    );
  },
);

RideListHeader.displayName = 'RideListHeader';
