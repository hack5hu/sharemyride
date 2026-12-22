import React from 'react';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useTheme } from 'styled-components/native';
import { Avatar } from '@/components/atoms/Avatar';
import { Typography } from '@/components/atoms/Typography';
import { useTranslation } from '@/hooks/useTranslation';
import { moderateScale } from '@/styles';
import { formatSeats, formatSegment } from './passengerFormatting';
import * as S from './PassengerManagement.styles';
import { PassengerRowActions } from './PassengerRowActions';
import { type Passenger, type PassengerManagementProps } from './types';

interface Props
  extends Pick<
    PassengerManagementProps,
    | 'isDriver'
    | 'hideActions'
    | 'isCompleted'
    | 'vehicleType'
    | 'onCancelPassenger'
    | 'onPassengerPress'
    | 'onRatePassenger'
  > {
  passenger: Passenger;
  hasBeenRated: boolean;
}

export const PassengerRow = React.memo(
  ({
    passenger,
    hasBeenRated,
    isDriver,
    hideActions,
    isCompleted,
    vehicleType,
    onCancelPassenger,
    onPassengerPress,
    onRatePassenger,
  }: Props) => {
    const theme = useTheme();
    const { translations: locale } = useTranslation();
    const t = locale.rideDetails;
    const passengerId =
      passenger.passengerId ||
      passenger.id ||
      (!isDriver ? passenger.bookingId : '') ||
      '';
    const segment = formatSegment(passenger.segment);
    const seats = formatSeats(
      passenger,
      locale.bookingConfirmed.seatPositions,
      vehicleType,
    );
    const count = passenger.seatsBooked;

    return (
      <S.PassengerCard
        onPress={() => onPassengerPress?.(passengerId)}
        disabled={!onPassengerPress || !passengerId}
        activeOpacity={0.7}
      >
        <Avatar
          source={{ uri: passenger.photoUrl }}
          placeholder={passenger.name}
          size="sm"
          border={false}
        />
        <S.PassengerInfo>
          <S.NameRow>
            <S.NameContent>
              <Typography
                variant="title"
                size="sm"
                weight="bold"
                numberOfLines={1}
              >
                {passenger.name}
              </Typography>
            </S.NameContent>
            {count !== undefined && count > 0 && (
              <S.SeatBadge>
                <Icon
                  name="event-seat"
                  size={moderateScale(12)}
                  color={theme.colors.primary}
                />
                <Typography
                  variant="label"
                  size="xs"
                  weight="bold"
                  color="primary"
                >
                  {count}{' '}
                  {count === 1 ? t.seatLabelSingular : t.seatsLabelPlural}
                </Typography>
              </S.SeatBadge>
            )}
          </S.NameRow>
          {segment && (
            <Typography
              variant="body"
              size="xs"
              color="on_surface_variant"
              numberOfLines={1}
            >
              {segment}
            </Typography>
          )}
          {seats && (
            <Typography
              variant="body"
              size="xs"
              color="on_surface_variant"
              numberOfLines={1}
            >
              {seats}
            </Typography>
          )}
        </S.PassengerInfo>
        <PassengerRowActions
          passenger={passenger}
          passengerId={passengerId}
          isDriver={isDriver}
          hideActions={hideActions}
          isCompleted={isCompleted}
          hasBeenRated={hasBeenRated}
          onCancelPassenger={onCancelPassenger}
          onRatePassenger={onRatePassenger}
          showChevron={Boolean(
            onPassengerPress &&
              passengerId &&
              !(isDriver && isCompleted && onRatePassenger),
          )}
        />
      </S.PassengerCard>
    );
  },
);
