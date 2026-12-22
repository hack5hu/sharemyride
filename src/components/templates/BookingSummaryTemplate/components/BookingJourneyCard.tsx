import React from 'react';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { useTheme } from 'styled-components/native';
import { Avatar } from '@/components/atoms/Avatar';
import { Typography } from '@/components/atoms/Typography';
import { VerifiedBadge } from '@/components/atoms/VerifiedBadge';
import { moderateScale } from '@/styles';
import * as S from '../BookingSummaryTemplate.styles';
import { type BookingSummaryDriver, type BookingSummaryStop } from '../types.d';

interface Props {
  dateLabel: string;
  durationLabel?: string;
  pickup: BookingSummaryStop;
  dropoff: BookingSummaryStop;
  driver: BookingSummaryDriver;
}

export const BookingJourneyCard = React.memo(
  ({ dateLabel, durationLabel, pickup, dropoff, driver }: Props) => {
    const theme = useTheme();

    return (
      <S.Card>
        <S.DateHeading>
          <Typography variant="title" size="md" weight="bold">
            {dateLabel}
          </Typography>
        </S.DateHeading>

        <S.TimelineBlock>
          <S.StopRow>
            <S.TimeColumn>
              <Typography variant="title" size="sm" weight="bold">
                {pickup.time}
              </Typography>
              {durationLabel ? (
                <Typography
                  variant="label"
                  size="xs"
                  color={theme.colors.on_surface_variant}
                >
                  {durationLabel}
                </Typography>
              ) : null}
            </S.TimeColumn>

            <S.TrackColumn>
              <S.Dot />
              <S.TrackLine />
            </S.TrackColumn>

            <S.StopDetails>
              <Typography variant="title" size="sm" weight="bold">
                {pickup.city}
              </Typography>
              <Typography
                variant="body"
                size="xs"
                color={theme.colors.on_surface_variant}
                numberOfLines={2}
              >
                {pickup.address}
              </Typography>
            </S.StopDetails>
          </S.StopRow>

          <S.StopRow>
            <S.TimeColumn>
              <Typography variant="title" size="sm" weight="bold">
                {dropoff.time}
              </Typography>
            </S.TimeColumn>

            <S.TrackColumn>
              <S.Dot />
            </S.TrackColumn>

            <S.StopDetails>
              <Typography variant="title" size="sm" weight="bold">
                {dropoff.city}
              </Typography>
              <Typography
                variant="body"
                size="xs"
                color={theme.colors.on_surface_variant}
                numberOfLines={2}
              >
                {dropoff.address}
              </Typography>
            </S.StopDetails>
          </S.StopRow>
        </S.TimelineBlock>

        <S.DriverDivider />

        <S.DriverRow>
          <MaterialIcons
            name="directions-car"
            size={moderateScale(22)}
            color={theme.colors.on_surface_variant}
          />
          <S.AvatarWrapper>
            <Avatar
              size="sm"
              source={{ uri: driver.avatar }}
              placeholder={driver.name}
            />
            {driver.isVerified ? (
              <S.BadgePin>
                <VerifiedBadge size={14} />
              </S.BadgePin>
            ) : null}
          </S.AvatarWrapper>
          <S.DriverMeta>
            <Typography variant="body" size="sm" weight="semibold">
              {driver.name}
            </Typography>
            <S.RatingRow>
              <MaterialIcons
                name="star"
                size={moderateScale(14)}
                color={theme.colors.warning}
              />
              <Typography
                variant="label"
                size="xs"
                color={theme.colors.on_surface_variant}
              >
                {driver.rating.toFixed(1)}
              </Typography>
            </S.RatingRow>
          </S.DriverMeta>
        </S.DriverRow>
      </S.Card>
    );
  },
);
