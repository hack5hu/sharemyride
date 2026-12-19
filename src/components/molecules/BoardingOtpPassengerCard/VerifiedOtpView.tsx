import React, { useMemo } from 'react';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useTheme } from 'styled-components/native';
import { Typography } from '@/components/atoms/Typography';
import { useLocale } from '@/constants/localization';
import { moderateScale } from '@/styles';
import * as S from './BoardingOtpPassengerCard.styles';

interface VerifiedOtpViewProps {
  enteredOtp?: string;
  verifiedAt?: string;
}

export const VerifiedOtpView: React.FC<VerifiedOtpViewProps> = React.memo(
  ({ enteredOtp, verifiedAt }) => {
    const theme = useTheme();
    const { boardingOtp: t } = useLocale();

    const formattedTime = useMemo(() => {
      if (!verifiedAt) return '';
      const date = new Date(verifiedAt);
      if (Number.isNaN(date.getTime())) return '';

      return date.toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      });
    }, [verifiedAt]);

    return (
      <S.Card $verified>
        <S.HeaderRow>
          <S.IconBadge $verified>
            <Icon
              name="check-circle"
              size={moderateScale(24)}
              color={theme.colors.on_primary}
            />
          </S.IconBadge>
          <S.HeaderTextGroup>
            <Typography
              variant="title"
              size="sm"
              weight="bold"
              color={theme.colors.on_primary_fixed}
            >
              {t.verifiedTitle}
            </Typography>
            <Typography
              variant="body"
              size="sm"
              color={theme.colors.on_primary_fixed_variant}
            >
              {t.verifiedSubtitle}
            </Typography>
          </S.HeaderTextGroup>
        </S.HeaderRow>

        {(enteredOtp || formattedTime) && (
          <S.VerifiedMetaRow>
            <Typography
              variant="label"
              size="md"
              weight="bold"
              color={theme.colors.on_surface}
            >
              {enteredOtp
                ? t.enteredOtpValue.replace('{{otp}}', enteredOtp)
                : t.statusVerified}
            </Typography>
            {!!formattedTime && (
              <Typography
                variant="body"
                size="sm"
                color={theme.colors.on_surface_variant}
              >
                {t.verifiedAtLabel.replace('{{time}}', formattedTime)}
              </Typography>
            )}
          </S.VerifiedMetaRow>
        )}
      </S.Card>
    );
  },
);

VerifiedOtpView.displayName = 'VerifiedOtpView';
