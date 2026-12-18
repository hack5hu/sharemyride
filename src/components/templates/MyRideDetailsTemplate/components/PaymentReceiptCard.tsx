import React from 'react';
import styled, { useTheme } from 'styled-components/native';
import { Button } from '@/components/atoms/Button';
import { Typography } from '@/components/atoms/Typography';
import { FeatureToggle } from '@/config/featureToggles';
import { useFeatureToggle } from '@/hooks/useFeatureToggle';
import { moderateScale, scale, verticalScale } from '@/styles';

const Card = styled.View`
  background-color: ${({ theme }) => theme.colors.surface_container_lowest};
  border-radius: ${moderateScale(16)}px;
  padding: ${moderateScale(18)}px;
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

const ActionCell = styled.View`
  flex: 1;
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
    downloadLabel,
    disputeLabel,
    onDownloadInvoice,
    onRaiseDispute,
  }) => {
    const theme = useTheme();
    const isPaymentEnabled = useFeatureToggle(FeatureToggle.PAYMENT_GATEWAY);
    const isInvoiceEnabled = useFeatureToggle(FeatureToggle.INVOICE_DOWNLOAD);
    const isDisputeEnabled = useFeatureToggle(FeatureToggle.PAYMENT_DISPUTE);

    const showInvoice = isPaymentEnabled && isInvoiceEnabled;
    const showDispute = isPaymentEnabled && isDisputeEnabled;

    if (!isPaymentEnabled || (!showInvoice && !showDispute)) return null;

    return (
      <Card>
        <HeaderRow>
          <Typography variant="title" size="sm" weight="bold">
            {title}
          </Typography>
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

        <Typography variant="title" size="md" weight="bold">
          ₹{Number(amount || 0).toFixed(0)}
        </Typography>

        <ActionsRow>
          {showInvoice && (
            <ActionCell>
              <Button
                variant="outline"
                icon="receipt-long"
                iconPosition="left"
                onPress={onDownloadInvoice}
              >
                {downloadLabel}
              </Button>
            </ActionCell>
          )}
          {showDispute && (
            <ActionCell>
              <Button
                variant="secondary"
                icon="support-agent"
                iconPosition="left"
                onPress={onRaiseDispute}
              >
                {disputeLabel}
              </Button>
            </ActionCell>
          )}
        </ActionsRow>
      </Card>
    );
  },
);

PaymentReceiptCard.displayName = 'PaymentReceiptCard';
