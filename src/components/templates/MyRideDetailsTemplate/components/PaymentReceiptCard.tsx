import React from 'react';
import Icon from 'react-native-vector-icons/MaterialIcons';
import styled, { useTheme } from 'styled-components/native';
import { Typography } from '@/components/atoms/Typography';
import { FeatureToggle } from '@/config/featureToggles';
import { useFeatureToggle } from '@/hooks/useFeatureToggle';
import { moderateScale, scale, verticalScale } from '@/styles';

const Card = styled.View`
  background-color: ${({ theme }) => theme.colors.surface_container_lowest};
  border-radius: ${moderateScale(16)}px;
  padding: ${moderateScale(16)}px;
  gap: ${verticalScale(12)}px;
  elevation: 2;
  shadow-color: ${({ theme }) => theme.colors.shadow};
  shadow-offset: 0px 2px;
  shadow-opacity: 0.05;
  shadow-radius: 8px;
`;

const HeaderRow = styled.View`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  gap: ${scale(8)}px;
`;

const TitleBlock = styled.View`
  flex: 1;
  gap: ${verticalScale(2)}px;
`;

const StatusPill = styled.View`
  background-color: ${({ theme }) => theme.colors.primary_fixed};
  border-radius: ${moderateScale(8)}px;
  padding: ${verticalScale(4)}px ${scale(10)}px;
`;

const ActionsRow = styled.View`
  flex-direction: row;
  gap: ${scale(10)}px;
`;

const ActionPill = styled.Pressable<{ $primary?: boolean }>`
  flex: 1;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  gap: ${scale(6)}px;
  border-radius: ${moderateScale(12)}px;
  padding-vertical: ${verticalScale(10)}px;
  padding-horizontal: ${scale(12)}px;
  background-color: ${({ theme, $primary }) =>
    $primary ? theme.colors.primary_fixed : theme.colors.surface_container_low};
`;

export interface PaymentReceiptCardProps {
  title: string;
  paidStatusLabel: string;
  amount: number | string;
  downloadLabel: string;
  disputeLabel: string;
  onDownloadInvoice: () => void;
  onRaiseDispute: () => void;
}

export const PaymentReceiptCard: React.FC<PaymentReceiptCardProps> = React.memo(
  ({
    title,
    paidStatusLabel,
    amount,
    onDownloadInvoice,
    onRaiseDispute,
  }) => {
    const theme = useTheme();
    const isPaymentEnabled = useFeatureToggle(FeatureToggle.PAYMENT_GATEWAY);

    if (!isPaymentEnabled) return null;

    return (
      <Card>
        <HeaderRow>
          <TitleBlock>
            <Typography
              variant="label"
              size="xs"
              color={theme.colors.on_surface_variant}
            >
              {title}
            </Typography>
            <Typography variant="title" size="md" weight="bold">
              ₹{Number(amount || 0).toFixed(0)}
            </Typography>
          </TitleBlock>
          <StatusPill>
            <Typography
              variant="label"
              size="xs"
              weight="bold"
              color={theme.colors.on_primary_fixed_variant}
            >
              {paidStatusLabel}
            </Typography>
          </StatusPill>
        </HeaderRow>

        <ActionsRow>
          <ActionPill $primary onPress={onDownloadInvoice}>
            <Icon
              name="receipt-long"
              size={moderateScale(16)}
              color={theme.colors.primary}
            />
            <Typography
              variant="label"
              size="sm"
              weight="bold"
              color={theme.colors.primary}
              numberOfLines={1}
            >
              Invoice
            </Typography>
          </ActionPill>

          <ActionPill onPress={onRaiseDispute}>
            <Icon
              name="support-agent"
              size={moderateScale(16)}
              color={theme.colors.on_surface}
            />
            <Typography
              variant="label"
              size="sm"
              weight="bold"
              color={theme.colors.on_surface}
              numberOfLines={1}
            >
              Get Help
            </Typography>
          </ActionPill>
        </ActionsRow>
      </Card>
    );
  },
);

PaymentReceiptCard.displayName = 'PaymentReceiptCard';
