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
      enteredOtp,
      verifiedAt,
      attemptsRemaining,
      isVerifying = false,
      errorMessage,
      onVerifyOtp,
      onClearError,
    }) => {
      const theme = useTheme();
      const { boardingOtp: t } = useLocale();
      const [otpValue, setOtpValue] = useState('');

      const isVerified = status === BoardingOtpStatus.VERIFIED;
      const isLocked = status === BoardingOtpStatus.LOCKED;
      const isExpired = status === BoardingOtpStatus.EXPIRED;
      const hasError =
        Boolean(errorMessage) ||
        status === BoardingOtpStatus.INVALID ||
        isLocked ||
        isExpired;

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
          if (finalCode.length === 3 && !isVerifying && !isLocked && !isExpired) {
            onVerifyOtp(finalCode);
          }
        },
        [isExpired, isLocked, isVerifying, onVerifyOtp, otpValue],
      );

      const resolvedError = useMemo(() => {
        if (errorMessage) return errorMessage;
        if (isLocked) return t.statusLockedDetail;
        if (isExpired) return t.statusExpiredDetail;
        if (status === BoardingOtpStatus.INVALID) return t.invalidOtpError;

        return '';
      }, [errorMessage, isExpired, isLocked, status, t]);

      if (isVerified) {
        return (
          <VerifiedOtpView enteredOtp={enteredOtp} verifiedAt={verifiedAt} />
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
              disabled={isVerifying || isLocked || isExpired}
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
              {attemptsRemaining !== undefined &&
                attemptsRemaining >= 0 &&
                !isLocked && (
                  <Typography
                    variant="body"
                    size="sm"
                    color={theme.colors.on_error_container}
                  >
                    {t.attemptsRemaining.replace(
                      '{{count}}',
                      String(attemptsRemaining),
                    )}
                  </Typography>
                )}
            </S.FeedbackBox>
          )}

          <S.ButtonWrapper>
            <Button
              onPress={() => handleSubmit(otpValue)}
              disabled={
                otpValue.length < 3 || isVerifying || isLocked || isExpired
              }
              loading={isVerifying}
            >
              {isVerifying ? t.verifyingButton : t.verifyButton}
            </Button>
          </S.ButtonWrapper>
        </S.Card>
      );
    },
  );

BoardingOtpPassengerCard.displayName = 'BoardingOtpPassengerCard';
