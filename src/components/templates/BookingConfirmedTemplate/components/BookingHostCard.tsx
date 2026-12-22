import React from 'react';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { useTheme } from 'styled-components/native';
import { Avatar } from '@/components/atoms/Avatar';
import { Typography } from '@/components/atoms/Typography';
import { moderateScale } from '@/styles';
import * as S from '../BookingConfirmedTemplate.styles';
import { type ConfirmedRideData } from '../types.d';

interface Props {
  label: string;
  host: ConfirmedRideData['driver'];
}

export const BookingHostCard = React.memo(({ label, host }: Props) => {
  const theme = useTheme();

  return (
    <S.DriverCard>
      <Avatar
        size="md"
        source={{ uri: host.avatar }}
        placeholder={host.name}
        border={false}
      />
      <S.DriverMeta>
        <Typography
          variant="label"
          size="xs"
          weight="medium"
          color={theme.colors.on_surface_variant}
        >
          {label}
        </Typography>
        <Typography
          variant="title"
          size="md"
          weight="bold"
          color={theme.colors.on_surface}
        >
          {host.name}
        </Typography>
        <S.RatingRow>
          {host.rating !== undefined ? (
            <S.RatingPill>
              <MaterialIcons
                name="star"
                size={moderateScale(13)}
                color={theme.colors.warning}
              />
              <Typography
                variant="label"
                size="xs"
                weight="bold"
                color={theme.colors.on_surface}
              >
                {typeof host.rating === 'number'
                  ? host.rating.toFixed(1)
                  : host.rating}
              </Typography>
            </S.RatingPill>
          ) : null}
          {host.car ? (
            <S.MetaBadge>
              <Typography
                variant="label"
                size="xs"
                color={theme.colors.on_surface_variant}
              >
                {host.car}
              </Typography>
            </S.MetaBadge>
          ) : null}
        </S.RatingRow>
      </S.DriverMeta>
    </S.DriverCard>
  );
});
