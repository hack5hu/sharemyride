import React from 'react';
import { useTheme } from 'styled-components/native';
import { Button } from '@/components/atoms/Button';
import { IconButton } from '@/components/atoms/IconButton';
import { Loader } from '@/components/atoms/Loader';
import { Typography } from '@/components/atoms/Typography';
import { BoardingOtpDriverCard } from '@/components/molecules/BoardingOtpDriverCard';
import { BoardingOtpPassengerCard } from '@/components/molecules/BoardingOtpPassengerCard';
import { BoardingOtpStatusList } from '@/components/molecules/BoardingOtpStatusList';
import { FixedFooter } from '@/components/molecules/FixedFooter';
import { RideTimeline } from '@/components/molecules/RideTimeline/RideTimeline';
import { ScreenShell } from '@/components/molecules/ScreenShell';
import { PassengerManagement } from '@/components/organisms/PassengerManagement/PassengerManagement';
import { RideComfortSection } from '@/components/organisms/RideComfortSection/RideComfortSection';
import { RideStatsStrip } from '@/components/organisms/RideStatsStrip/RideStatsStrip';
import { RideVehicleCard } from '@/components/organisms/RideVehicleCard/RideVehicleCard';
import { CancellationReasonBox } from '@/components/templates/RideInformationTemplate/components/CancellationReasonBox';
import { DriverCard } from '@/components/templates/RideInformationTemplate/components/DriverCard';
import { BoardingOtpStatus } from '@/constants/enums';
import { useLocale } from '@/constants/localization';
import { PassengerSummarySection } from './components/PassengerSummarySection';
import { PaymentReceiptCard } from './components/PaymentReceiptCard';
import { RatingInvitationCard } from './components/RatingInvitationCard';
import * as S from './MyRideDetailsTemplate.styles';
import { type MyRideDetailsTemplateProps } from './types.d';
import { mapRideDetailsData } from './utils/rideMapper';

export const MyRideDetailsTemplate: React.FC<MyRideDetailsTemplateProps> =
  React.memo(
    ({
      ride,
      rideCheckIn,
      handleBack,
      handleViewRoute,
      handleCopyAddress,
      handleChat,
      handleCall,
      isLoading,
      isDriver,
      onCancelRide,
      onCancelPassenger,
      onReportRide,
      handlePassengerProfile,
      handleDriverProfile,
      onRateDriver,
      onRatePassenger,
      onDownloadInvoice,
      onRaiseDispute,
    }) => {
      const translations = useLocale();
      const theme = useTheme();

      if (isLoading) {
        return (
          <ScreenShell noPaddingBottom
            title={translations.rideDetails.headerTitle}
            onBack={handleBack}
          >
            <Loader message={translations.rideDetails.fetchingDetails} />
          </ScreenShell>
        );
      }

      if (!ride) return null;

      const {
        departureDateLabel,
        departureTime,
        durationLabel,
        seatsLeft,
        passengerPrice,
        passengerSeatInfo,
        timelinePoints,
        comfortFeatures,
        driverData,
        passengerData,
        isArchived,
        isCompleted,
      } = mapRideDetailsData(ride, translations, isDriver);

      const showFooter = !isArchived;
      const showCheckIn = !isArchived && Boolean(rideCheckIn?.checkInEnabled);
      const resolvedRideId = String(ride.rideId ?? ride.id ?? ride.bookingId ?? '');
      const pinPassengersToTop = isCompleted && isDriver;

      const passengerSection = (
        <PassengerManagement
          rideId={resolvedRideId}
          isDriver={isDriver}
          passengers={passengerData}
          seatsLeft={ride.availableSeats ?? ride.seatsLeft ?? 0}
          onCancelPassenger={onCancelPassenger}
          onPassengerPress={handlePassengerProfile}
          hideActions={isArchived}
          vehicleType={ride.vehicle?.type}
          onRatePassenger={onRatePassenger}
          isCompleted={isCompleted}
        />
      );

      return (
        <S.Root>
          <ScreenShell noPaddingBottom
            title={translations.rideDetails.headerTitle}
            onBack={handleBack}
            rightElement={
              !isArchived && onReportRide ? (
                <IconButton
                  variant="surface"
                  icon="flag"
                  iconColor={theme.colors.error}
                  onPress={onReportRide}
                />
              ) : undefined
            }
          >
            <S.ScrollContent showsVerticalScrollIndicator={false}>
              <S.ContentPadding>
                {isArchived && ride.cancellationReason && (
                  <CancellationReasonBox
                    cancellationReason={ride.cancellationReason}
                  />
                )}

                {isCompleted &&
                  !isDriver &&
                  onRateDriver &&
                  driverData && (
                    <RatingInvitationCard
                      hasRated={driverData.hasRated}
                      driverName={ride.driver?.name || 'Driver'}
                      onRateDriver={onRateDriver}
                      t={translations.rating}
                    />
                  )}

                {showCheckIn && rideCheckIn && isDriver && (
                  <>
                    {!isCompleted && (
                      <BoardingOtpDriverCard
                        otp={rideCheckIn.boardingCode}
                        verifiedCount={rideCheckIn.checkedInCount}
                        totalPassengers={rideCheckIn.totalPassengers}
                        started={false}
                        completed={isCompleted}
                        onCopyOtp={rideCheckIn.onCopyCode}
                      />
                    )}
                    <BoardingOtpStatusList
                      passengers={rideCheckIn.passengers}
                      disabled={isCompleted}
                    />
                  </>
                )}

                {showCheckIn && rideCheckIn && !isDriver && (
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
                )}

                {pinPassengersToTop && passengerSection}

                <S.SectionCard>
                  <S.TimelineLabelRow>
                    <Typography
                      variant="label"
                      size="md"
                      weight="bold"
                      color="#0058bc"
                    >
                      {translations.rideDetails.timelineTitle.toUpperCase()}
                    </Typography>
                  </S.TimelineLabelRow>
                  <RideTimeline
                    points={timelinePoints}
                    showActions={true}
                    onMapPress={handleViewRoute}
                    onCopyAddress={handleCopyAddress}
                    isDriver={isDriver}
                  />
                </S.SectionCard>

                {isDriver ? (
                  <RideStatsStrip
                    departureDate={departureDateLabel}
                    departureTime={departureTime}
                    durationLabel={durationLabel}
                    seatsLeft={seatsLeft}
                    t={translations.rideDetails}
                  />
                ) : (
                  <PassengerSummarySection
                    departureDateLabel={departureDateLabel}
                    departureTime={departureTime}
                    durationLabel={durationLabel}
                    passengerSeatInfo={passengerSeatInfo}
                    passengerPrice={passengerPrice}
                    t={translations.rideDetails}
                  />
                )}

                {!isDriver && onDownloadInvoice && onRaiseDispute && (
                  <PaymentReceiptCard
                    title={translations.rideDetails.paymentReceiptTitle}
                    paidStatusLabel={translations.rideDetails.paidStatusLabel}
                    amount={passengerPrice}
                    downloadLabel={translations.rideDetails.downloadInvoice}
                    disputeLabel={translations.rideDetails.raisePaymentDispute}
                    onDownloadInvoice={onDownloadInvoice}
                    onRaiseDispute={onRaiseDispute}
                  />
                )}

                {!isDriver && driverData && (
                  <DriverCard
                    driver={driverData}
                    handleDriverProfile={() =>
                      handleDriverProfile?.(driverData.id)
                    }
                    handleChat={handleChat}
                    showChat={true}
                    isCompleted={isCompleted}
                  />
                )}

                <RideComfortSection
                  features={comfortFeatures}
                  t={translations.rideDetails}
                />

                {ride.vehicle && (
                  <RideVehicleCard
                    vehicle={ride.vehicle}
                    t={
                      translations.rideDetails as unknown as Record<
                        string,
                        string
                      >
                    }
                  />
                )}

                {!pinPassengersToTop && passengerSection}
              </S.ContentPadding>
            </S.ScrollContent>

            {showFooter && (
              <FixedFooter>
                <Button
                  variant="outline"
                  icon={isDriver ? 'cancel' : 'person-remove'}
                  iconPosition="left"
                  onPress={
                    isDriver ? onCancelRide : () => onCancelPassenger('')
                  }
                >
                  {isDriver
                    ? translations.rideDetails.cancelRide
                    : translations.rideDetails.cancelBooking}
                </Button>
              </FixedFooter>
            )}
          </ScreenShell>
        </S.Root>
      );
    },
  );

MyRideDetailsTemplate.displayName = 'MyRideDetailsTemplate';
