import React, { useCallback, useMemo } from 'react';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useTheme } from 'styled-components/native';
import { useLocale } from '@/constants/localization';
import { useTranslation } from '@/hooks/useTranslation';
import { moderateScale } from '@/styles';
import {
  Container,
  TopSection,
  LeftActions,
  TitleText,
  TabNavigation,
  TabButton,
  TabLabel,
  TabBadge,
  TabBadgeText,
  ReviewStrip,
  ReviewStripTitle,
  ReviewStripCta,
  ReviewStripCtaText,
  ReviewStripDismiss,
} from './MyRidesHeader.styles';
import { type MyRidesHeaderProps, type MyRidesTab } from './types.d';

export const MyRidesHeader: React.FC<MyRidesHeaderProps> = React.memo(
  ({
    activeTab,
    onTabChange,
    hasRequests = false,
    pendingReviewCount = 0,
    pendingReview,
    onRateReview,
    onDismissReview,
  }) => {
    const { t } = useTranslation();
    const { rating: tRating } = useLocale();
    const theme = useTheme();

    const rawTabs: { label: string; value: MyRidesTab }[] = [
      { label: t('myRides.requestsTab'), value: 'requests' },
      { label: t('myRides.upcomingTab'), value: 'upcoming' },
      { label: t('myRides.draftsTab'), value: 'drafts' },
      { label: t('myRides.archiveTab'), value: 'archive' },
    ];

    const TABS = rawTabs.filter(tab => tab.value !== 'requests' || hasRequests);

    const stripLabel = useMemo(() => {
      if (!pendingReview) return '';
      const base = pendingReview.isDriver
        ? tRating.bannerDriverTitle.replace(
            '{{place}}',
            pendingReview.placeName || tRating.defaultTripLabel,
          )
        : tRating.bannerPassengerTitle.replace(
            '{{name}}',
            pendingReview.targetUserName || tRating.defaultDriverName,
          );

      return pendingReviewCount > 1
        ? `${base} · +${pendingReviewCount - 1}`
        : base;
    }, [pendingReview, pendingReviewCount, tRating]);

    const handleRatePress = useCallback(() => {
      if (pendingReview && onRateReview) {
        onRateReview(pendingReview);
      }
    }, [onRateReview, pendingReview]);

    const handleDismissPress = useCallback(() => {
      if (pendingReview && onDismissReview) {
        onDismissReview(pendingReview.rideId);
      }
    }, [onDismissReview, pendingReview]);

    return (
      <Container>
        <TopSection>
          <LeftActions>
            <TitleText>My Rides</TitleText>
          </LeftActions>
        </TopSection>

        {!!pendingReview && !!onRateReview && !!onDismissReview && (
          <ReviewStrip accessibilityRole="button" onPress={handleRatePress}>
            <Icon
              name="star"
              size={moderateScale(16)}
              color={theme.colors.warning}
            />
            <ReviewStripTitle numberOfLines={1}>{stripLabel}</ReviewStripTitle>
            <ReviewStripCta>
              <ReviewStripCtaText>{tRating.rateShortLabel}</ReviewStripCtaText>
            </ReviewStripCta>
            <ReviewStripDismiss
              accessibilityRole="button"
              accessibilityLabel={tRating.bannerDismissAccessibility}
              hitSlop={moderateScale(8)}
              onPress={e => {
                e.stopPropagation();
                handleDismissPress();
              }}
            >
              <Icon
                name="close"
                size={moderateScale(16)}
                color={theme.colors.on_surface_variant}
              />
            </ReviewStripDismiss>
          </ReviewStrip>
        )}

        <TabNavigation>
          {TABS.map(tab => (
            <TabButton
              key={tab.value}
              isActive={activeTab === tab.value}
              onPress={() => onTabChange(tab.value)}
              activeOpacity={0.7}
            >
              <TabLabel isActive={activeTab === tab.value}>{tab.label}</TabLabel>
              {tab.value === 'archive' && pendingReviewCount > 0 && (
                <TabBadge>
                  <TabBadgeText>
                    {pendingReviewCount > 9 ? '9+' : pendingReviewCount}
                  </TabBadgeText>
                </TabBadge>
              )}
            </TabButton>
          ))}
        </TabNavigation>
      </Container>
    );
  },
);

MyRidesHeader.displayName = 'MyRidesHeader';
