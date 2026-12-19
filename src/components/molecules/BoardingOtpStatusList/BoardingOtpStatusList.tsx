import React, { useMemo } from 'react';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useTheme } from 'styled-components/native';
import { Avatar } from '@/components/atoms/Avatar';
import { Typography } from '@/components/atoms/Typography';
import { BoardingOtpStatus } from '@/constants/enums';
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
      return 'schedule';
  }
};

export const BoardingOtpStatusList: React.FC<BoardingOtpStatusListProps> =
  React.memo(({ passengers }) => {
    const theme = useTheme();
    const { boardingOtp: t } = useLocale();

    const statusLabels = useMemo<Record<BoardingOtpStatus, string>>(
      () => ({
        [BoardingOtpStatus.VERIFIED]: t.statusVerified,
        [BoardingOtpStatus.PENDING]: t.statusPending,
        [BoardingOtpStatus.INVALID]: t.statusInvalid,
        [BoardingOtpStatus.LOCKED]: t.statusLocked,
        [BoardingOtpStatus.EXPIRED]: t.statusExpired,
      }),
      [t],
    );

    const verifiedCount = useMemo(
      () =>
        passengers.filter(p => p.status === BoardingOtpStatus.VERIFIED).length,
      [passengers],
    );

    const countSummary = useMemo(
      () =>
        t.verifiedProgress
          .replace('{{verified}}', String(verifiedCount))
          .replace('{{total}}', String(passengers.length)),
      [passengers.length, t.verifiedProgress, verifiedCount],
    );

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
              const statusColor =
                passenger.status === BoardingOtpStatus.VERIFIED
                  ? theme.colors.on_primary_fixed
                  : passenger.status === BoardingOtpStatus.PENDING
                    ? theme.colors.on_surface
                    : theme.colors.on_error_container;

              const verifiedTime = passenger.verifiedAt
                ? new Date(passenger.verifiedAt)
                : null;
              const formattedTime =
                verifiedTime && !Number.isNaN(verifiedTime.getTime())
                  ? verifiedTime.toLocaleTimeString([], {
                      hour: '2-digit',
                      minute: '2-digit',
                    })
                  : '';

              return (
                <S.Row key={passenger.bookingId}>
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
                    {!!passenger.pickupLocation && (
                      <Typography
                        variant="body"
                        size="sm"
                        color={theme.colors.on_surface_variant}
                        numberOfLines={1}
                      >
                        {passenger.pickupLocation}
                      </Typography>
                    )}
                    <Typography
                      variant="body"
                      size="sm"
                      color={
                        passenger.enteredOtp
                          ? theme.colors.on_surface
                          : theme.colors.on_surface_variant
                      }
                    >
                      {passenger.enteredOtp
                        ? t.enteredOtpValue.replace(
                            '{{otp}}',
                            passenger.enteredOtp,
                          )
                        : t.waitingForOtp}
                    </Typography>
                  </S.PassengerMeta>

                  <S.RightColumn>
                    <S.StatusPill $status={passenger.status}>
                      <Icon
                        name={getStatusIcon(passenger.status)}
                        size={moderateScale(12)}
                        color={statusColor}
                      />
                      <Typography
                        variant="label"
                        size="sm"
                        weight="bold"
                        color={statusColor}
                      >
                        {statusLabels[passenger.status]}
                      </Typography>
                    </S.StatusPill>
                    {!!formattedTime && (
                      <Typography
                        variant="body"
                        size="sm"
                        color={theme.colors.on_surface_variant}
                      >
                        {formattedTime}
                      </Typography>
                    )}
                  </S.RightColumn>
                </S.Row>
              );
            })}
          </S.List>
        )}
      </S.Container>
    );
  });

BoardingOtpStatusList.displayName = 'BoardingOtpStatusList';
