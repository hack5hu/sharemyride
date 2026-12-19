import React, { useCallback, useMemo, useState } from 'react';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useTheme } from 'styled-components/native';
import { Button } from '@/components/atoms/Button';
import { Typography } from '@/components/atoms/Typography';
import { OtpInput } from '@/components/molecules/OtpInput';
import { BoardingOtpStatus } from '@/constants/enums';
import { useLocale } from '@/constants/localization';
import { moderateScale } from '@/styles';
import * as S from './BoardingOtpPassengerCard.styles';
import { VerifiedOtpView } from './VerifiedOtpView';
import type { BoardingOtpPassengerCardProps } from './types.d';

export const BoardingOtpPassengerCard: React.FC<BoardingOtpPassengerCardProps> =
  React.memo(
    ({
      status,
      checkedIn = false,
      canCheckIn = true,
      isLockedOut = false,
      hintMessage,
      enteredOtp,
      verifiedAt,
      isVerifying = false,
      errorMessage,
      onVerifyOtp,
      onClearError,
    }) => {
      const theme = useTheme();
      const { boardingOtp: t } = useLocale();
      const [otpValue, setOtpValue] = useState('');

      const isVerified = checkedIn || status === BoardingOtpStatus.VERIFIED;
      const isLocked = isLockedOut || status === BoardingOtpStatus.LOCKED;
      const hasError =
        Boolean(errorMessage) ||
        status === BoardingOtpStatus.INVALID ||
        isLocked;

      const handleTextChange = useCallback(
        (text: string) => {
          setOtpValue(text);
          if (errorMessage && onClearError) {
            onClearError();
          }
        },
        [errorMessage, onClearError],
      );

      const handleSubmit = useCallback(
        (code?: string) => {
          const finalCode = (code ?? otpValue).trim();
          if (finalCode.length === 3 && !isVerifying && !isLocked && canCheckIn) {
            onVerifyOtp(finalCode);
          }
        },
        [canCheckIn, isLocked, isVerifying, onVerifyOtp, otpValue],
      );

      const resolvedError = useMemo(() => {
        if (errorMessage) return errorMessage;
        if (isLocked) return t.statusLockedDetail;
        if (status === BoardingOtpStatus.INVALID) return t.invalidOtpError;

        return '';
      }, [errorMessage, isLocked, status, t]);

      if (isVerified) {
        return (
          <VerifiedOtpView enteredOtp={enteredOtp} verifiedAt={verifiedAt} />
        );
      }

      if (isLocked) {
        return (
          <S.Card $verified={false}>
            <S.HeaderRow>
              <S.IconBadge $verified={false}>
                <Icon
                  name="lock"
                  size={moderateScale(22)}
                  color={theme.colors.error}
                />
              </S.IconBadge>
              <S.HeaderTextGroup>
                <Typography
                  variant="title"
                  size="sm"
                  weight="bold"
                  color={theme.colors.on_surface}
                >
                  {t.statusLocked}
                </Typography>
                <Typography
                  variant="body"
                  size="sm"
                  color={theme.colors.on_error_container}
                >
                  {resolvedError}
                </Typography>
              </S.HeaderTextGroup>
            </S.HeaderRow>
          </S.Card>
        );
      }

      if (!canCheckIn) {
        return (
          <S.Card $verified={false}>
            <S.HeaderRow>
              <S.IconBadge $verified={false}>
                <Icon
                  name="schedule"
                  size={moderateScale(22)}
                  color={theme.colors.primary}
                />
              </S.IconBadge>
              <S.HeaderTextGroup>
                <Typography
                  variant="title"
                  size="sm"
                  weight="bold"
                  color={theme.colors.on_surface}
                >
                  {t.passengerCardTitle}
                </Typography>
                <Typography
                  variant="body"
                  size="sm"
                  color={theme.colors.on_surface_variant}
                >
                  {hintMessage || t.passengerCardSubtitle}
                </Typography>
              </S.HeaderTextGroup>
            </S.HeaderRow>
          </S.Card>
        );
      }

      return (
        <S.Card $verified={false}>
          <S.HeaderRow>
            <S.IconBadge $verified={false}>
              <Icon
                name="lock-open"
                size={moderateScale(22)}
                color={theme.colors.primary}
              />
            </S.IconBadge>
            <S.HeaderTextGroup>
              <Typography
                variant="title"
                size="sm"
                weight="bold"
                color={theme.colors.on_surface}
              >
                {t.passengerCardTitle}
              </Typography>
              <Typography
                variant="body"
                size="sm"
                color={theme.colors.on_surface_variant}
              >
                {t.passengerCardSubtitle}
              </Typography>
            </S.HeaderTextGroup>
          </S.HeaderRow>

          <S.OtpWrapper>
            <OtpInput
              length={3}
              onTextChange={handleTextChange}
              onFilled={handleSubmit}
              error={hasError}
              disabled={isVerifying}
            />
          </S.OtpWrapper>

          {hasError && !!resolvedError && (
            <S.FeedbackBox $isError>
              <Typography
                variant="body"
                size="sm"
                weight="semibold"
                color={theme.colors.on_error_container}
              >
                {resolvedError}
              </Typography>
            </S.FeedbackBox>
          )}

          <S.ButtonWrapper>
            <Button
              onPress={() => handleSubmit(otpValue)}
              disabled={otpValue.length < 3 || isVerifying}
              loading={isVerifying}
            >
              {isVerifying ? t.checkingInButton : t.checkInButton}
            </Button>
          </S.ButtonWrapper>
        </S.Card>
      );
    },
  );

BoardingOtpPassengerCard.displayName = 'BoardingOtpPassengerCard';
