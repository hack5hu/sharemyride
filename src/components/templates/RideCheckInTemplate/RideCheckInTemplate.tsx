import React from 'react';
import { RefreshControl } from 'react-native';
import { useTheme } from 'styled-components/native';
import { Loader } from '@/components/atoms/Loader';
import { Typography } from '@/components/atoms/Typography';
import { BoardingOtpDriverCard } from '@/components/molecules/BoardingOtpDriverCard';
import { BoardingOtpPassengerCard } from '@/components/molecules/BoardingOtpPassengerCard';
import { BoardingOtpStatusList } from '@/components/molecules/BoardingOtpStatusList';
import { RideTimeline } from '@/components/molecules/RideTimeline/RideTimeline';
import { ScreenShell } from '@/components/molecules/ScreenShell';
import { RideVehicleCard } from '@/components/organisms/RideVehicleCard/RideVehicleCard';
import { DriverCard } from '@/components/templates/RideInformationTemplate/components/DriverCard';
import { BoardingOtpStatus } from '@/constants/enums';
import { useLocale } from '@/constants/localization';
import * as S from './RideCheckInTemplate.styles';
import type { RideCheckInTemplateProps } from './types.d';

export const RideCheckInTemplate: React.FC<RideCheckInTemplateProps> =
  React.memo(
    ({
      isLoading,
      isRefreshing,
      isDriver,
      isCompleted,
      vehicle,
      driver,
      timelinePoints = [],
      rideCheckIn,
      onBack,
      onRefresh,
      onChatPress,
      onCallPress,
      onDriverProfile,
      onDriverChat,
      onDriverCall,
    }) => {
      const theme = useTheme();
      const t = useLocale();
      const title = isDriver
        ? t.activeRideDriver.screenTitle
        : t.activeRidePassenger.screenTitle;

      if (isLoading) {
        return (
          <ScreenShell title={title} onBack={onBack}>
            <Loader message={t.rideDetails.fetchingDetails} />
          </ScreenShell>
        );
      }

      return (
        <ScreenShell title={title} onBack={onBack}>
          <S.ScrollContent
            showsVerticalScrollIndicator={false}
            refreshControl={
              <RefreshControl
                refreshing={isRefreshing}
                onRefresh={onRefresh}
                tintColor={theme.colors.primary}
                colors={[theme.colors.primary]}
              />
            }
          >
            <S.Content>
              {rideCheckIn.checkInEnabled && isDriver && (
                <BoardingOtpDriverCard
                  otp={rideCheckIn.boardingCode}
                  verifiedCount={rideCheckIn.checkedInCount}
                  totalPassengers={rideCheckIn.totalPassengers}
                  started={false}
                  completed={isCompleted}
                  onCopyOtp={rideCheckIn.onCopyCode}
                />
              )}

              {rideCheckIn.checkInEnabled && !isDriver && (
                <S.PassengerCardWrapper>
                  <BoardingOtpPassengerCard
                    status={
                      rideCheckIn.checkedIn
                        ? BoardingOtpStatus.VERIFIED
                        : rideCheckIn.isLockedOut
                          ? BoardingOtpStatus.LOCKED
                          : BoardingOtpStatus.PENDING
                    }
                    checkedIn={rideCheckIn.checkedIn}
                    canCheckIn={rideCheckIn.canCheckIn}
                    isLockedOut={rideCheckIn.isLockedOut}
                    hintMessage={rideCheckIn.hintMessage}
                    verifiedAt={rideCheckIn.boardedAt}
                    isVerifying={rideCheckIn.isCheckingIn}
                    errorMessage={rideCheckIn.errorMessage}
                    onVerifyOtp={rideCheckIn.onSubmitCode}
                    onClearError={rideCheckIn.onClearError}
                  />
                </S.PassengerCardWrapper>
              )}

              {!!vehicle && (
                <RideVehicleCard
                  vehicle={vehicle}
                  t={t.rideDetails as unknown as Record<string, string>}
                />
              )}

              {!isDriver && !!driver && (
                <DriverCard
                  driver={driver}
                  handleDriverProfile={() => onDriverProfile?.()}
                  handleChat={() => onDriverChat?.()}
                  handleCall={driver.phoneNumber ? onDriverCall : undefined}
                  showChat={true}
                  isCompleted={isCompleted}
                />
              )}

              {!isDriver && timelinePoints.length > 0 && (
                <S.TimelineCard>
                  <Typography
                    variant="label"
                    size="md"
                    weight="bold"
                    color={theme.colors.primary}
                  >
                    {t.rideDetails.timelineTitle.toUpperCase()}
                  </Typography>
                  <RideTimeline
                    points={timelinePoints}
                    showActions={false}
                    isDriver={false}
                  />
                </S.TimelineCard>
              )}

              {isDriver && (
                <BoardingOtpStatusList
                  passengers={rideCheckIn.passengers}
                  disabled={isCompleted}
                  onChatPress={onChatPress}
                  onCallPress={onCallPress}
                />
              )}
            </S.Content>
          </S.ScrollContent>
        </ScreenShell>
      );
    },
  );

RideCheckInTemplate.displayName = 'RideCheckInTemplate';
