import React from 'react';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { useTheme } from 'styled-components/native';
import { Avatar } from '@/components/atoms/Avatar';
import { Button } from '@/components/atoms/Button';
import { Loader } from '@/components/atoms/Loader';
import { Typography } from '@/components/atoms/Typography';
import { VerifiedBadge } from '@/components/atoms/VerifiedBadge';
import { FixedFooter } from '@/components/molecules/FixedFooter';
import { ScreenShell } from '@/components/molecules/ScreenShell';
import { ConfirmationModal } from '@/components/organisms/ConfirmationModal';
import { moderateScale, verticalScale } from '@/styles';
import * as S from './BookingSummaryTemplate.styles';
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
      verificationMessage,
      paymentError,
      errorConfirmLabel,
      onDismissPaymentError,
      onBack,
      onConfirmAndPay,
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
                {/* Journey & Driver Card */}
                <S.Card>
                  <S.DateHeading>
                    <Typography variant="title" size="md" weight="bold">
                      {dateLabel}
                    </Typography>
                  </S.DateHeading>

                  <S.TimelineBlock>
                    <S.StopRow>
                      <S.TimeColumn>
                        <Typography variant="title" size="sm" weight="bold">
                          {pickup.time}
                        </Typography>
                        {durationLabel ? (
                          <Typography
                            variant="label"
                            size="xs"
                            color={theme.colors.on_surface_variant}
                          >
                            {durationLabel}
                          </Typography>
                        ) : null}
                      </S.TimeColumn>

                      <S.TrackColumn>
                        <S.Dot />
                        <S.TrackLine />
                      </S.TrackColumn>

                      <S.StopDetails>
                        <Typography variant="title" size="sm" weight="bold">
                          {pickup.city}
                        </Typography>
                        <Typography
                          variant="body"
                          size="xs"
                          color={theme.colors.on_surface_variant}
                          numberOfLines={2}
                        >
                          {pickup.address}
                        </Typography>
                      </S.StopDetails>
                    </S.StopRow>

                    <S.StopRow>
                      <S.TimeColumn>
                        <Typography variant="title" size="sm" weight="bold">
                          {dropoff.time}
                        </Typography>
                      </S.TimeColumn>

                      <S.TrackColumn>
                        <S.Dot />
                      </S.TrackColumn>

                      <S.StopDetails>
                        <Typography variant="title" size="sm" weight="bold">
                          {dropoff.city}
                        </Typography>
                        <Typography
                          variant="body"
                          size="xs"
                          color={theme.colors.on_surface_variant}
                          numberOfLines={2}
                        >
                          {dropoff.address}
                        </Typography>
                      </S.StopDetails>
                    </S.StopRow>
                  </S.TimelineBlock>

                  <S.DriverDivider />

                  <S.DriverRow>
                    <MaterialIcons
                      name="directions-car"
                      size={moderateScale(22)}
                      color={theme.colors.on_surface_variant}
                    />
                    <S.AvatarWrapper>
                      <Avatar
                        size="sm"
                        source={{ uri: driver.avatar }}
                        placeholder={driver.name}
                      />
                      {driver.isVerified ? (
                        <S.BadgePin>
                          <VerifiedBadge size={14} />
                        </S.BadgePin>
                      ) : null}
                    </S.AvatarWrapper>
                    <S.DriverMeta>
                      <Typography variant="body" size="sm" weight="semibold">
                        {driver.name}
                      </Typography>
                      <S.RatingRow>
                        <MaterialIcons
                          name="star"
                          size={moderateScale(14)}
                          color={theme.colors.warning}
                        />
                        <Typography
                          variant="label"
                          size="xs"
                          color={theme.colors.on_surface_variant}
                        >
                          {driver.rating.toFixed(1)}
                        </Typography>
                      </S.RatingRow>
                    </S.DriverMeta>
                  </S.DriverRow>
                </S.Card>

                {/* Price Summary Card */}
                <S.Card>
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
                onPress={onConfirmAndPay}
              >
                {t.confirmAndPay}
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
            showCancel={false}
            type="danger"
          />
        </S.Root>
      );
    },
  );

BookingSummaryTemplate.displayName = 'BookingSummaryTemplate';
