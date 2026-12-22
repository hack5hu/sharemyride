import React from 'react';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useTheme } from 'styled-components/native';
import { Typography } from '@/components/atoms/Typography';
import { useTranslation } from '@/hooks/useTranslation';
import { moderateScale } from '@/styles';
import * as S from './PassengerManagement.styles';
import { type Passenger, type PassengerManagementProps } from './types';

interface Props
  extends Pick<
    PassengerManagementProps,
    | 'isDriver'
    | 'hideActions'
    | 'isCompleted'
    | 'onCancelPassenger'
    | 'onRatePassenger'
  > {
  passenger: Passenger;
  passengerId: string;
  hasBeenRated: boolean;
  showChevron: boolean;
}

export const PassengerRowActions = React.memo(
  ({
    passenger,
    passengerId,
    isDriver,
    hideActions,
    isCompleted,
    hasBeenRated,
    showChevron,
    onCancelPassenger,
    onRatePassenger,
  }: Props) => {
    const theme = useTheme();
    const {
      translations: { rating },
    } = useTranslation();

    return (
      <S.RightActionsGroup>
        {isDriver &&
          !hideActions &&
          onCancelPassenger &&
          passenger.bookingId && (
            <S.RemoveButton
              activeOpacity={0.8}
              onPress={() => onCancelPassenger(passenger.bookingId || '')}
            >
              <Icon
                name="person-remove"
                size={moderateScale(18)}
                color={theme.colors.error}
              />
            </S.RemoveButton>
          )}
        {isDriver &&
          isCompleted &&
          onRatePassenger &&
          (hasBeenRated ? (
            <S.RatedBadge>
              <Icon
                name="check-circle"
                size={moderateScale(16)}
                color={theme.colors.on_surface_variant}
              />
              <Typography
                variant="label"
                size="xs"
                weight="bold"
                color="on_surface_variant"
              >
                {rating.ratedStatus}
              </Typography>
            </S.RatedBadge>
          ) : (
            <S.RateButton
              activeOpacity={0.8}
              disabled={!passengerId}
              onPress={() =>
                onRatePassenger(passengerId, passenger.name, passenger.photoUrl)
              }
            >
              <Icon
                name="star"
                size={moderateScale(15)}
                color={theme.colors.warning}
              />
              <Typography
                variant="label"
                size="xs"
                weight="bold"
                color="on_surface"
              >
                {rating.rateShortLabel}
              </Typography>
            </S.RateButton>
          ))}
        {showChevron && (
          <Icon
            name="chevron-right"
            size={moderateScale(18)}
            color={theme.colors.on_surface_variant}
          />
        )}
      </S.RightActionsGroup>
    );
  },
);
