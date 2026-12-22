import React from 'react';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useTheme } from 'styled-components/native';
import { Typography } from '@/components/atoms/Typography';
import { useTranslation } from '@/hooks/useTranslation';
import { moderateScale } from '@/styles';
import * as S from './PassengerManagement.styles';
import { PassengerRow } from './PassengerRow';
import { type PassengerManagementProps } from './types';
import { usePassengerRatings } from './usePassengerRatings';

export type { Passenger } from './types';

export const PassengerManagement = React.memo(
  ({
    rideId,
    isDriver,
    passengers = [],
    onCancelPassenger,
    onPassengerPress,
    hideActions = false,
    vehicleType,
    onRatePassenger,
    isCompleted = false,
  }: PassengerManagementProps) => {
    const theme = useTheme();
    const {
      translations: { rideDetails, rating },
    } = useTranslation();
    const isPassengerRated = usePassengerRatings(rideId);
    const unratedCount =
      isCompleted && isDriver && onRatePassenger
        ? passengers.filter(passenger => !isPassengerRated(passenger)).length
        : 0;

    return (
      <S.SectionCard>
        <S.SectionLabelRow>
          <S.SectionLabelLeft>
            <S.SectionDot color={theme.colors.tertiary} />
            <Typography
              variant="label"
              size="xs"
              weight="bold"
              color="on_surface_variant"
            >
              {isDriver
                ? rideDetails.passengerDetailsTitle
                : rideDetails.fellowTravelersTitle}
            </Typography>
          </S.SectionLabelLeft>
          {unratedCount > 0 && (
            <S.PendingRatePill>
              <Typography
                variant="label"
                size="xs"
                weight="bold"
                color="on_surface"
              >
                {rating.pendingCountLabel.replace(
                  '{{count}}',
                  String(unratedCount),
                )}
              </Typography>
            </S.PendingRatePill>
          )}
        </S.SectionLabelRow>
        {passengers.length ? (
          <S.PassengerList>
            {passengers.map((passenger, index) => (
              <PassengerRow
                key={
                  passenger.bookingId ||
                  passenger.passengerId ||
                  passenger.id ||
                  index
                }
                passenger={passenger}
                isDriver={isDriver}
                hideActions={hideActions}
                isCompleted={isCompleted}
                vehicleType={vehicleType}
                hasBeenRated={isPassengerRated(passenger)}
                onCancelPassenger={onCancelPassenger}
                onPassengerPress={onPassengerPress}
                onRatePassenger={onRatePassenger}
              />
            ))}
          </S.PassengerList>
        ) : (
          <S.EmptyStateContainer>
            <Icon
              name="people-outline"
              size={moderateScale(22)}
              color={theme.colors.on_surface_variant}
            />
            <Typography variant="body" size="sm" color="on_surface_variant">
              {isDriver
                ? rideDetails.noPassengersBooked
                : rideDetails.noCoRidersYet}
            </Typography>
          </S.EmptyStateContainer>
        )}
      </S.SectionCard>
    );
  },
);
