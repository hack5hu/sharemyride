import React, { useMemo } from 'react';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useTheme } from 'styled-components/native';
import { Avatar } from '@/components/atoms/Avatar';
import { Typography } from '@/components/atoms/Typography';
import {
  BoardedBy,
  BoardingOtpStatus,
  TripCheckInStatus,
} from '@/constants/enums';
import { useLocale } from '@/constants/localization';
import { moderateScale } from '@/styles';
import * as S from './BoardingOtpStatusList.styles';
import type { BoardingOtpStatusListProps } from './types.d';

const getStatusIcon = (status: BoardingOtpStatus): string => {
  switch (status) {
    case BoardingOtpStatus.VERIFIED:
      return 'check-circle';
    case BoardingOtpStatus.INVALID:
    case BoardingOtpStatus.EXPIRED:
      return 'error-outline';
    case BoardingOtpStatus.LOCKED:
      return 'lock';
    default:
      return 'radio-button-unchecked';
  }
};

export const BoardingOtpStatusList: React.FC<BoardingOtpStatusListProps> =
  React.memo(
    ({
      passengers,
      togglingBookingId = null,
      disabled = false,
      onToggleBoarded,
      onChatPress,
      onCallPress,
    }) => {
      const theme = useTheme();
      const { boardingOtp: t, activeRidePassenger: tPassenger } = useLocale();

      const checkedInCount = useMemo(
        () => passengers.filter(p => p.checkedIn).length,
        [passengers],
      );

      const countSummary = useMemo(
        () =>
          t.checkInProgress
            .replace('{{verified}}', String(checkedInCount))
            .replace('{{total}}', String(passengers.length)),
        [checkedInCount, passengers.length, t.checkInProgress],
      );

      const getTripLabel = (
        tripStatus: TripCheckInStatus | null,
        checkedIn: boolean,
      ) => {
        if (tripStatus === TripCheckInStatus.COMPLETED) return t.tripCompleted;
        if (tripStatus === TripCheckInStatus.NO_SHOW) return t.tripNoShow;
        if (tripStatus === TripCheckInStatus.CHECKED_IN || checkedIn) {
          return t.tripCheckedIn;
        }

        return t.tripWaiting;
      };

      return (
        <S.Container>
          <S.HeaderRow>
            <Typography
              variant="label"
              size="md"
              weight="bold"
              color={theme.colors.on_surface_variant}
            >
              {t.passengersStatusTitle}
            </Typography>
            <Typography
              variant="label"
              size="sm"
              weight="bold"
              color={theme.colors.primary}
            >
              {countSummary}
            </Typography>
          </S.HeaderRow>

          {passengers.length === 0 ? (
            <S.EmptyBox>
              <Typography
                variant="body"
                size="sm"
                color={theme.colors.on_surface_variant}
              >
                {t.noPassengersYet}
              </Typography>
            </S.EmptyBox>
          ) : (
            <S.List>
              {passengers.map(passenger => {
                const isBusy = togglingBookingId === passenger.bookingId;
                const statusColor = passenger.checkedIn
                  ? theme.colors.on_primary_fixed
                  : passenger.tripStatus === TripCheckInStatus.NO_SHOW
                    ? theme.colors.on_error_container
                    : theme.colors.on_surface;
                const pillStatus = passenger.checkedIn
                  ? BoardingOtpStatus.VERIFIED
                  : passenger.tripStatus === TripCheckInStatus.NO_SHOW
                    ? BoardingOtpStatus.INVALID
                    : BoardingOtpStatus.PENDING;

                const seatsText =
                  passenger.seats.length > 0
                    ? t.seatLabel.replace('{{seats}}', passenger.seats.join(', '))
                    : '';
                const subtitle = [seatsText, passenger.pickupLocation]
                  .filter(Boolean)
                  .join(' · ');
                const boardedHint =
                  passenger.boardedBy === BoardedBy.DRIVER
                    ? t.checkedInByDriver
                    : passenger.boardedBy === BoardedBy.PASSENGER
                      ? t.checkedInByPassenger
                      : passenger.bookingStatus || t.waitingForOtp;

                return (
                  <S.Row
                    key={passenger.bookingId}
                    disabled={disabled || isBusy || !onToggleBoarded}
                    onPress={() =>
                      onToggleBoarded?.(passenger.bookingId, !passenger.checkedIn)
                    }
                  >
                    <Avatar
                      source={
                        passenger.avatar ? { uri: passenger.avatar } : undefined
                      }
                      placeholder={passenger.name}
                      size="sm"
                    />

                    <S.PassengerMeta>
                      <Typography
                        variant="label"
                        size="md"
                        weight="bold"
                        color={theme.colors.on_surface}
                        numberOfLines={1}
                      >
                        {passenger.name}
                      </Typography>
                      {!!subtitle && (
                        <Typography
                          variant="body"
                          size="sm"
                          color={theme.colors.on_surface_variant}
                          numberOfLines={1}
                        >
                          {subtitle}
                        </Typography>
                      )}
                      <Typography
                        variant="body"
                        size="sm"
                        color={
                          passenger.checkedIn
                            ? theme.colors.on_surface
                            : theme.colors.on_surface_variant
                        }
                      >
                        {boardedHint}
                      </Typography>
                      {(!!onChatPress || (!!onCallPress && !!passenger.phone)) && (
                        <S.ContactRow>
                          {!!onChatPress && (
                            <S.ContactPill
                              onPress={() => onChatPress(passenger)}
                            >
                              <Icon
                                name="chat-bubble-outline"
                                size={moderateScale(12)}
                                color={theme.colors.primary}
                              />
                              <Typography
                                variant="label"
                                size="sm"
                                weight="bold"
                                color={theme.colors.primary}
                              >
                                {tPassenger.chat}
                              </Typography>
                            </S.ContactPill>
                          )}
                          {!!onCallPress && !!passenger.phone && (
                            <S.ContactPill
                              onPress={() => onCallPress(passenger)}
                            >
                              <Icon
                                name="call"
                                size={moderateScale(12)}
                                color={theme.colors.primary}
                              />
                              <Typography
                                variant="label"
                                size="sm"
                                weight="bold"
                                color={theme.colors.primary}
                              >
                                {passenger.phone}
                              </Typography>
                            </S.ContactPill>
                          )}
                        </S.ContactRow>
                      )}
                    </S.PassengerMeta>

                    <S.RightColumn>
                      <S.StatusPill $status={pillStatus}>
                        <Icon
                          name={getStatusIcon(pillStatus)}
                          size={moderateScale(14)}
                          color={statusColor}
                        />
                        <Typography
                          variant="label"
                          size="sm"
                          weight="bold"
                          color={statusColor}
                        >
                          {getTripLabel(passenger.tripStatus, passenger.checkedIn)}
                        </Typography>
                      </S.StatusPill>
                    </S.RightColumn>
                  </S.Row>
                );
              })}
            </S.List>
          )}
        </S.Container>
      );
    },
  );

BoardingOtpStatusList.displayName = 'BoardingOtpStatusList';
