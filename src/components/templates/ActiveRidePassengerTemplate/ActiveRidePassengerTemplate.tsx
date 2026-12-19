import React from 'react';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useTheme } from 'styled-components/native';
import { BoardingOtpPassengerCard } from '@/components/molecules/BoardingOtpPassengerCard';
import { ScreenShell } from '@/components/molecules/ScreenShell';
import { TimelineStopItem } from '@/components/molecules/TimelineStopItem';
import { useLocale } from '@/constants/localization';
import { moderateScale } from '@/styles';
import * as S from './ActiveRidePassengerTemplate.styles';
import { PassengerDriverCard } from './PassengerDriverCard';
import { PassengerHeroCard } from './PassengerHeroCard';
import { PassengerVehicleCard } from './PassengerVehicleCard';
import type { ActiveRidePassengerTemplateProps } from './types.d';

export const ActiveRidePassengerTemplate: React.FC<ActiveRidePassengerTemplateProps> =
  React.memo(
    ({
      onBack,
      etaMinutes,
      distanceKm,
      otpStatus,
      enteredOtp,
      verifiedAt,
      attemptsRemaining,
      isVerifyingOtp,
      otpErrorMessage,
      onVerifyOtp,
      onClearOtpError,
      driver,
      vehicleInfo,
      timeline,
      onChatPress,
      onCallPress,
      onSafetyCenterPress,
      nextStopName,
      nextStopLat,
      nextStopLon,
      onCopyLocation,
      onOpenMap,
    }) => {
      const theme = useTheme();
      const { activeRidePassenger: t } = useLocale();

      const safeEta = Number(etaMinutes || 0);
      const safeDistance = Number(distanceKm || 0);

      return (
        <ScreenShell title={t.screenTitle} onBack={onBack}>
          <S.Container>
            <S.ScrollContent showsVerticalScrollIndicator={false}>
              <PassengerHeroCard
                t={t}
                safeEta={safeEta}
                safeDistance={safeDistance}
                nextStopName={nextStopName}
                nextStopLat={nextStopLat}
                nextStopLon={nextStopLon}
                onCopyLocation={onCopyLocation}
                onOpenMap={onOpenMap}
              />

              <BoardingOtpPassengerCard
                status={otpStatus}
                enteredOtp={enteredOtp}
                verifiedAt={verifiedAt}
                attemptsRemaining={attemptsRemaining}
                isVerifying={isVerifyingOtp}
                errorMessage={otpErrorMessage}
                onVerifyOtp={onVerifyOtp}
                onClearError={onClearOtpError}
              />

              <PassengerDriverCard
                driver={driver}
                chatLabel={t.chat}
                callLabel={t.call}
                onChatPress={onChatPress}
                onCallPress={onCallPress}
              />

              {!!vehicleInfo && (
                <PassengerVehicleCard vehicleInfo={vehicleInfo} />
              )}

              <S.TimelineCard>
                <S.TimelineHeader>{t.timelineTitle}</S.TimelineHeader>
                {timeline.map((item, index) => (
                  <TimelineStopItem
                    key={item.id}
                    item={item}
                    isLast={index === timeline.length - 1}
                    onCopyLocation={onCopyLocation}
                    onOpenMap={onOpenMap}
                    copyLabel={t.copyLocation}
                    copiedLabel={t.copiedLocation}
                    mapLabel={t.openInMap}
                  />
                ))}
              </S.TimelineCard>

              <S.SafetyCenterButton onPress={onSafetyCenterPress}>
                <Icon
                  name="shield"
                  size={moderateScale(18)}
                  color={theme.colors.error}
                />
                <S.SafetyCenterButtonText>
                  {t.safetyEmergencyCenter}
                </S.SafetyCenterButtonText>
              </S.SafetyCenterButton>
            </S.ScrollContent>
          </S.Container>
        </ScreenShell>
      );
    },
  );

ActiveRidePassengerTemplate.displayName = 'ActiveRidePassengerTemplate';
