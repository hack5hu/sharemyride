import React from 'react';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useTheme } from 'styled-components/native';
import { BoardingOtpDriverCard } from '@/components/molecules/BoardingOtpDriverCard';
import { BoardingOtpStatusList } from '@/components/molecules/BoardingOtpStatusList';
import { ScreenShell } from '@/components/molecules/ScreenShell';
import { StopGroupCard } from '@/components/molecules/StopGroupCard';
import { useLocale } from '@/constants/localization';
import { moderateScale } from '@/styles';
import * as S from './ActiveRideDriverTemplate.styles';
import { DriverVehicleCard } from './DriverVehicleCard';
import type { ActiveRideDriverTemplateProps } from './types.d';

export const ActiveRideDriverTemplate: React.FC<ActiveRideDriverTemplateProps> =
  React.memo(
    ({
      onBack,
      boardingOtp,
      verifiedCount,
      totalPassengers,
      otpPassengers,
      isOtpLoading,
      isRefreshingOtp,
      otpErrorMessage,
      onCopyOtp,
      onRefreshOtp,
      onRetryOtp,
      groupedStops,
      vehicleInfo,
      onChatPress,
      onCallPress,
      onSafetyCenterPress,
      onCopyLocation,
      onOpenMap,
    }) => {
      const theme = useTheme();
      const { activeRideDriver: t } = useLocale();

      return (
        <ScreenShell title={t.screenTitle} onBack={onBack}>
          <S.Container>
            <S.ScrollContent showsVerticalScrollIndicator={false}>
              <S.BodyContent>
                <BoardingOtpDriverCard
                  otp={boardingOtp}
                  verifiedCount={verifiedCount}
                  totalPassengers={totalPassengers}
                  isLoading={isOtpLoading}
                  isRefreshing={isRefreshingOtp}
                  errorMessage={otpErrorMessage}
                  onCopyOtp={onCopyOtp}
                  onRefreshOtp={onRefreshOtp}
                  onRetry={onRetryOtp}
                />

                <BoardingOtpStatusList passengers={otpPassengers} />

                {groupedStops.length > 0 && (
                  <S.StopsSection>
                    <S.StopsHeader>{t.stopsTitle}</S.StopsHeader>
                    {groupedStops.map((group, groupIndex) => (
                      <StopGroupCard
                        key={group.stopId}
                        group={group}
                        groupIndex={groupIndex + 1}
                        onChatPress={onChatPress}
                        onCallPress={onCallPress}
                        onCopyLocation={onCopyLocation}
                        onOpenMap={onOpenMap}
                      />
                    ))}
                  </S.StopsSection>
                )}

                {!!vehicleInfo && (
                  <DriverVehicleCard
                    vehicleInfo={vehicleInfo}
                    batteryRemainingText={t.batteryRemaining}
                  />
                )}

                <S.SafetyButton onPress={onSafetyCenterPress}>
                  <Icon
                    name="shield"
                    size={moderateScale(20)}
                    color={theme.colors.error}
                  />
                  <S.SafetyButtonText>{t.safetyCenter}</S.SafetyButtonText>
                </S.SafetyButton>
              </S.BodyContent>
            </S.ScrollContent>
          </S.Container>
        </ScreenShell>
      );
    },
  );

ActiveRideDriverTemplate.displayName = 'ActiveRideDriverTemplate';
