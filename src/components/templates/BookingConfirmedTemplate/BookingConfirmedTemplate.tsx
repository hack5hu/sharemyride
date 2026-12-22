import React from 'react';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { useTheme } from 'styled-components/native';
import { Button } from '@/components/atoms/Button';
import { Typography } from '@/components/atoms/Typography';
import { ScreenShell } from '@/components/molecules/ScreenShell';
import { FeatureToggle } from '@/config/featureToggles';
import { useFeatureToggle } from '@/hooks/useFeatureToggle';
import { moderateScale } from '@/styles';
import * as S from './BookingConfirmedTemplate.styles';
import { BookingBoardingNotice } from './components/BookingBoardingNotice';
import { BookingDetailCard } from './components/BookingDetailCard';
import { BookingHostCard } from './components/BookingHostCard';
import { BookingPaymentCard } from './components/BookingPaymentCard';
import { type BookingConfirmedTemplateProps } from './types.d';

export const BookingConfirmedTemplate: React.FC<
  BookingConfirmedTemplateProps
> = ({ t, rideData, handleGoToMyRides, handleShareDetails }) => {
  const theme = useTheme();
  const showPayment = useFeatureToggle(FeatureToggle.PAYMENT_GATEWAY);
  const showShareDetails = useFeatureToggle(FeatureToggle.SHARE_RIDE_DETAILS);

  return (
    <ScreenShell>
      <S.MainContent showsVerticalScrollIndicator={false}>
        <S.SuccessArea>
          <S.SuccessGlowRing>
            <S.SuccessIconContainer
              colors={[theme.colors.primary, theme.colors.primary_container]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <MaterialIcons
                name="check"
                size={moderateScale(30)}
                color={theme.colors.on_primary}
              />
            </S.SuccessIconContainer>
          </S.SuccessGlowRing>
          <S.SuccessTitle>{t.successTitle}</S.SuccessTitle>
          <S.SuccessSubtitle>{t.successSubtitle}</S.SuccessSubtitle>
        </S.SuccessArea>

        <BookingBoardingNotice
          title={t.boardingNoticeTitle}
          message={t.boardingNoticeText}
        />

        <S.RideSummaryGrid>
          <Typography
            variant="title"
            size="md"
            weight="bold"
            color={theme.colors.on_surface}
          >
            {t.rideDetailsTitle}
          </Typography>
          <BookingHostCard label={t.driverLabel} host={rideData.driver} />
          <S.Row>
            <BookingDetailCard
              iconName="schedule"
              label={t.pickupTimeLabel}
              value={rideData.pickupTime}
              subValue={rideData.departureDate}
            />
            <BookingDetailCard
              iconName="event-seat"
              label={t.seatsBookedLabel}
              value={rideData.seatNumber}
              subValue={rideData.seatPreference}
            />
          </S.Row>
          {showPayment && rideData.paidAmount !== undefined ? (
            <BookingPaymentCard
              title={t.paymentSuccessTitle}
              amount={t.paymentPaidAmount.replace(
                '{amount}',
                rideData.paidAmount.toFixed(2),
              )}
              referenceLabel={t.paymentReferenceLabel}
              paymentId={rideData.paymentId}
            />
          ) : null}
        </S.RideSummaryGrid>
      </S.MainContent>

      <S.ActionArea>
        <Button
          onPress={handleGoToMyRides}
          icon="arrow-forward"
          iconPosition="right"
        >
          {t.primaryCTA}
        </Button>
        {showShareDetails ? (
          <Button
            onPress={handleShareDetails}
            variant="secondary"
            icon="share"
            iconPosition="left"
          >
            {t.secondaryCTA}
          </Button>
        ) : null}
      </S.ActionArea>
    </ScreenShell>
  );
};
