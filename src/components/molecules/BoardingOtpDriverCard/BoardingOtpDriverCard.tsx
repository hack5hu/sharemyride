import React, { useCallback, useMemo } from 'react';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useTheme } from 'styled-components/native';
import { Box } from '@/components/atoms/Box';
import { Button } from '@/components/atoms/Button';
import { Loader } from '@/components/atoms/Loader';
import { Typography } from '@/components/atoms/Typography';
import { useLocale } from '@/constants/localization';
import { moderateScale } from '@/styles';
import * as S from './BoardingOtpDriverCard.styles';
import type { BoardingOtpDriverCardProps } from './types.d';

export const BoardingOtpDriverCard: React.FC<BoardingOtpDriverCardProps> =
  React.memo(
    ({
      otp,
      verifiedCount,
      totalPassengers,
      started = false,
      completed = false,
      message,
      isLoading = false,
      isStartingRide = false,
      isCompletingRide = false,
      errorMessage,
      onCopyOtp,
      onStartRide,
      onEndRide,
      onRetry,
    }) => {
      const theme = useTheme();
      const { boardingOtp: t } = useLocale();

      const sanitizedOtp = useMemo(() => (otp || '').trim().slice(0, 3), [otp]);
      const hasCode = sanitizedOtp.length === 3;
      const digits = useMemo(
        () => (hasCode ? sanitizedOtp.split('') : ['—', '—', '—']),
        [hasCode, sanitizedOtp],
      );

      const allVerified =
        totalPassengers > 0 && verifiedCount >= totalPassengers;

      const progressLabel = useMemo(
        () =>
          t.checkInProgress
            .replace('{{verified}}', String(verifiedCount))
            .replace('{{total}}', String(totalPassengers)),
        [t.checkInProgress, verifiedCount, totalPassengers],
      );

      const handleCopy = useCallback(() => {
        if (hasCode) {
          onCopyOtp(sanitizedOtp);
        }
      }, [hasCode, onCopyOtp, sanitizedOtp]);

      return (
        <S.Card>
          <S.TopRow>
            <S.TitleGroup>
              <S.IconBadge>
                <Icon
                  name="pin"
                  size={moderateScale(20)}
                  color={theme.colors.primary}
                />
              </S.IconBadge>
              <S.TitleTextGroup>
                <Typography
                  variant="title"
                  size="sm"
                  weight="bold"
                  color={theme.colors.on_surface}
                >
                  {t.driverCardTitle}
                </Typography>
                <Typography
                  variant="body"
                  size="sm"
                  color={theme.colors.on_surface_variant}
                >
                  {message || t.driverCardSubtitle}
                </Typography>
              </S.TitleTextGroup>
            </S.TitleGroup>

            <S.ProgressPill $allVerified={allVerified}>
              <Typography
                variant="label"
                size="sm"
                weight="bold"
                color={
                  allVerified
                    ? theme.colors.on_primary_fixed
                    : theme.colors.on_surface_variant
                }
              >
                {progressLabel}
              </Typography>
            </S.ProgressPill>
          </S.TopRow>

          {isLoading ? (
            <Box>
              <Loader message={t.loadingOtp} />
            </Box>
          ) : (
            !completed && (
              <S.DigitsRow>
                {digits.map((digit, index) => (
                  <S.DigitTile key={`digit-${index}`}>
                    <Typography
                      variant="display"
                      size="sm"
                      weight="bold"
                      color={theme.colors.on_primary_fixed}
                    >
                      {digit}
                    </Typography>
                  </S.DigitTile>
                ))}
              </S.DigitsRow>
            )
          )}

          {!!errorMessage && (
            <S.ErrorBox>
              <Typography
                variant="body"
                size="sm"
                color={theme.colors.on_error_container}
              >
                {errorMessage}
              </Typography>
            </S.ErrorBox>
          )}

          {!completed && (
            <S.ActionsRow>
              {hasCode && (
                <S.ActionPill
                  onPress={handleCopy}
                  accessibilityLabel={t.copyOtp}
                >
                  <Icon
                    name="content-copy"
                    size={moderateScale(14)}
                    color={theme.colors.primary}
                  />
                  <Typography
                    variant="label"
                    size="sm"
                    weight="bold"
                    color={theme.colors.primary}
                  >
                    {t.copyOtp}
                  </Typography>
                </S.ActionPill>
              )}

              {onRetry && !hasCode && !isLoading && (
                <S.ActionPill
                  onPress={onRetry}
                  accessibilityLabel={t.retryLabel}
                >
                  <Icon
                    name="refresh"
                    size={moderateScale(14)}
                    color={theme.colors.on_surface_variant}
                  />
                  <Typography
                    variant="label"
                    size="sm"
                    weight="bold"
                    color={theme.colors.on_surface_variant}
                  >
                    {t.retryLabel}
                  </Typography>
                </S.ActionPill>
              )}
            </S.ActionsRow>
          )}

          {!completed && !started && onStartRide && (
            <Button
              onPress={onStartRide}
              loading={isStartingRide}
              disabled={isStartingRide || isLoading}
            >
              {isStartingRide ? t.startingRideButton : t.startRideButton}
            </Button>
          )}

          {!completed && started && onEndRide && (
            <Button
              variant="secondary"
              onPress={onEndRide}
              loading={isCompletingRide}
              disabled={isCompletingRide || isLoading}
            >
              {isCompletingRide ? t.endingRideButton : t.endRideButton}
            </Button>
          )}
        </S.Card>
      );
    },
  );

BoardingOtpDriverCard.displayName = 'BoardingOtpDriverCard';
