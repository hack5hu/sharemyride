import React from 'react';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { useTheme } from 'styled-components/native';
import { Typography } from '@/components/atoms/Typography';
import { moderateScale } from '@/styles';
import * as S from '../BookingConfirmedTemplate.styles';

interface Props {
  title: string;
  amount: string;
  referenceLabel: string;
  paymentId?: string;
}

export const BookingPaymentCard = React.memo(
  ({ title, amount, referenceLabel, paymentId }: Props) => {
    const theme = useTheme();

    return (
      <S.PaymentCard>
        <S.IconBox>
          <MaterialIcons
            name="payments"
            size={moderateScale(20)}
            color={theme.colors.primary}
          />
        </S.IconBox>
        <S.PaymentMeta>
          <Typography
            variant="body"
            size="sm"
            weight="bold"
            color={theme.colors.on_surface}
          >
            {title}
          </Typography>
          <Typography
            variant="title"
            size="sm"
            weight="bold"
            color={theme.colors.on_surface}
          >
            {amount}
          </Typography>
          {paymentId ? (
            <Typography
              variant="label"
              size="xs"
              color={theme.colors.on_surface_variant}
            >
              {referenceLabel}
            </Typography>
          ) : null}
          {paymentId ? (
            <Typography
              variant="label"
              size="xs"
              color={theme.colors.on_surface_variant}
            >
              {paymentId}
            </Typography>
          ) : null}
        </S.PaymentMeta>
      </S.PaymentCard>
    );
  },
);
