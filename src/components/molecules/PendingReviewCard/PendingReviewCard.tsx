import React, { useCallback, useMemo } from 'react';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useTheme } from 'styled-components/native';
import { Typography } from '@/components/atoms/Typography';
import { useLocale } from '@/constants/localization';
import { moderateScale } from '@/styles';
import * as S from './PendingReviewCard.styles';
import { type PendingReviewCardProps } from './types';

export const PendingReviewCard: React.FC<PendingReviewCardProps> = React.memo(
  ({ review, pendingCount = 1, onRatePress, onDismissPress }) => {
    const { rating: tRating } = useLocale();
    const theme = useTheme();

    const title = useMemo(() => {
      if (review.isDriver) {
        return tRating.bannerDriverTitle.replace(
          '{{place}}',
          review.placeName || tRating.defaultTripLabel,
        );
      }

      return tRating.bannerPassengerTitle.replace(
        '{{name}}',
        review.targetUserName || tRating.defaultDriverName,
      );
    }, [review.isDriver, review.placeName, review.targetUserName, tRating]);

    const subtitle = review.isDriver
      ? tRating.bannerDriverSubtitle
      : tRating.bannerPassengerSubtitle;

    const handleRate = useCallback(() => {
      onRatePress(review);
    }, [onRatePress, review]);

    const handleDismiss = useCallback(() => {
      onDismissPress(review.rideId);
    }, [onDismissPress, review.rideId]);

    return (
      <S.CardContainer>
        <S.TopRow>
          <S.IconBadge>
            <Icon
              name="star-rate"
              size={moderateScale(20)}
              color={theme.colors.primary}
            />
          </S.IconBadge>

          <S.TextBlock>
            <Typography variant="title" size="xs" weight="bold">
              {title}
            </Typography>
            <Typography
              variant="body"
              size="xs"
              color={theme.colors.on_surface_variant}
            >
              {subtitle}
            </Typography>
          </S.TextBlock>

          <S.DismissButton
            accessibilityRole="button"
            accessibilityLabel={tRating.bannerDismissAccessibility}
            hitSlop={moderateScale(8)}
            onPress={handleDismiss}
          >
            <Icon
              name="close"
              size={moderateScale(18)}
              color={theme.colors.on_surface_variant}
            />
          </S.DismissButton>
        </S.TopRow>

        <S.ActionRow>
          {pendingCount > 1 ? (
            <S.PendingBadge>
              <Typography
                variant="label"
                size="xs"
                weight="bold"
                color={theme.colors.on_surface}
              >
                {tRating.pendingRidesCountLabel.replace(
                  '{{count}}',
                  String(pendingCount),
                )}
              </Typography>
            </S.PendingBadge>
          ) : (
            <S.PendingSpacer />
          )}

          <S.RateActionPill accessibilityRole="button" onPress={handleRate}>
            <Typography
              variant="label"
              size="xs"
              weight="bold"
              color={theme.colors.on_primary}
            >
              {tRating.rateButtonText}
            </Typography>
          </S.RateActionPill>
        </S.ActionRow>
      </S.CardContainer>
    );
  },
);

PendingReviewCard.displayName = 'PendingReviewCard';
