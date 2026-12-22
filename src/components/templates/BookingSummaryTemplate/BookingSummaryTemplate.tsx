import React from 'react';
import { useTheme } from 'styled-components/native';
import { Button } from '@/components/atoms/Button';
import { Loader } from '@/components/atoms/Loader';
import { Typography } from '@/components/atoms/Typography';
import { FixedFooter } from '@/components/molecules/FixedFooter';
import { ScreenShell } from '@/components/molecules/ScreenShell';
import { ConfirmationModal } from '@/components/organisms/ConfirmationModal';
import { verticalScale } from '@/styles';
import * as S from './BookingSummaryTemplate.styles';
import { BookingJourneyCard } from './components/BookingJourneyCard';
import { type BookingSummaryTemplateProps } from './types.d';

export const BookingSummaryTemplate: React.FC<BookingSummaryTemplateProps> =
  React.memo(
    ({
      t,
      seatSummaryText,
      dateLabel,
      durationLabel,
      pickup,
      dropoff,
      driver,
      isBooking,
      isVerifying,
      isRecoveryRequired,
      recoveryReference,
      fareUpdated,
      verificationMessage,
      paymentError,
      errorConfirmLabel,
      onDismissPaymentError,
      onBack,
      onConfirmAndPay,
      onCheckStatus,
    }) => {
      const theme = useTheme();

      if (isVerifying) {
        return <Loader message={verificationMessage} />;
      }

      return (
        <S.Root>
          <ScreenShell noPaddingBottom title={t.headerTitle} onBack={onBack}>
            <S.ScrollContent
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{ paddingBottom: verticalScale(120) }}
            >
              <S.Content>
                <BookingJourneyCard
                  dateLabel={dateLabel}
                  durationLabel={durationLabel}
                  pickup={pickup}
                  dropoff={dropoff}
                  driver={driver}
                />

                {/* Price Summary Card */}
                <S.Card>
                  {isRecoveryRequired ? (
                    <>
                      <Typography variant="title" size="md" weight="bold">
                        {t.recoveryTitle}
                      </Typography>
                      <Typography
                        variant="body"
                        size="sm"
                        color={theme.colors.on_surface_variant}
                      >
                        {t.recoveryMessage}
                      </Typography>
                      <Typography variant="label" size="sm">
                        {recoveryReference}
                      </Typography>
                    </>
                  ) : fareUpdated ? (
                    <Typography
                      variant="body"
                      size="sm"
                      color={theme.colors.on_surface_variant}
                    >
                      {t.fareUpdated}
                    </Typography>
                  ) : null}
                  <Typography variant="title" size="md" weight="bold">
                    {t.priceSummaryTitle}
                  </Typography>

                  <S.PriceRow>
                    <S.PriceLeft>
                      <Typography variant="title" size="sm" weight="bold">
                        {seatSummaryText}
                      </Typography>
                      <Typography
                        variant="body"
                        size="xs"
                        color={theme.colors.on_surface_variant}
                      >
                        {t.paymentMethodSubtitle}
                      </Typography>
                    </S.PriceLeft>
                    <Typography variant="title" size="sm" weight="bold">
                      {t.paymentMethodTitle}
                    </Typography>
                  </S.PriceRow>
                </S.Card>
              </S.Content>
            </S.ScrollContent>

            <FixedFooter>
              <Button
                variant="primary"
                icon="bolt"
                iconPosition="left"
                loading={isBooking}
                disabled={isBooking}
                onPress={isRecoveryRequired ? onCheckStatus : onConfirmAndPay}
              >
                {isRecoveryRequired ? t.checkStatus : t.confirmAndPay}
              </Button>
            </FixedFooter>
          </ScreenShell>

          <ConfirmationModal
            isVisible={Boolean(paymentError)}
            onClose={() => onDismissPaymentError?.()}
            onConfirm={() => onDismissPaymentError?.()}
            title={paymentError?.title || ''}
            message={paymentError?.message || ''}
            confirmLabel={errorConfirmLabel || 'OK'}
            hideCancel
            type="danger"
          />
        </S.Root>
      );
    },
  );

BookingSummaryTemplate.displayName = 'BookingSummaryTemplate';
