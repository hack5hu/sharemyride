import React from 'react';
import { Pressable } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useTheme } from 'styled-components/native';
import { Avatar } from '@/components/atoms/Avatar';
import { Box } from '@/components/atoms/Box';
import { Button } from '@/components/atoms/Button';
import { IconButton } from '@/components/atoms/IconButton';
import { Loader } from '@/components/atoms/Loader';
import { Typography } from '@/components/atoms/Typography';
import { BoardingOtpDriverCard } from '@/components/molecules/BoardingOtpDriverCard';
import { BoardingOtpPassengerCard } from '@/components/molecules/BoardingOtpPassengerCard';
import { FixedFooter } from '@/components/molecules/FixedFooter';
import { RideTimeline } from '@/components/molecules/RideTimeline/RideTimeline';
import { ScreenShell } from '@/components/molecules/ScreenShell';
import { PassengerManagement } from '@/components/organisms/PassengerManagement/PassengerManagement';
import { RideComfortSection } from '@/components/organisms/RideComfortSection/RideComfortSection';
import { RideStatsStrip } from '@/components/organisms/RideStatsStrip/RideStatsStrip';
import { RideVehicleCard } from '@/components/organisms/RideVehicleCard/RideVehicleCard';
import { CancellationReasonBox } from '@/components/templates/RideInformationTemplate/components/CancellationReasonBox';
import { DriverCard } from '@/components/templates/RideInformationTemplate/components/DriverCard';
import { BoardingOtpStatus, UserType } from '@/constants/enums';
import { useLocale } from '@/constants/localization';
import { useAppNavigation } from '@/hooks/useAppNavigation';
import { useAuthStore } from '@/store/useAuthStore';
import { moderateScale, scale } from '@/styles';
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
      const { navigate } = useAppNavigation();
      const userType = useAuthStore(state => state.user?.userType);
      const normalizedUserType = String(userType || '').toUpperCase();
      const isVendor = normalizedUserType === UserType.VENDOR;
      const isAssignedDriverAccount = normalizedUserType === UserType.DRIVER;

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
      const resolvedRideId = String(
        ride.rideId ?? ride.id ?? ride.bookingId ?? '',
      );
      const pinPassengersToTop = isCompleted && isDriver;
      const driverObj = (ride.assignedDriver || ride.driver) as
        | {
            id?: number | string;
            userId?: string;
            name?: string;
            phoneNumber?: string;
          }
        | undefined;
      const assignedDriverId = driverObj?.userId
        ? String(driverObj.userId)
        : '';
      const assignedDriverName =
        ride.assignedDriverName || ride.driverName || driverObj?.name || '';
      const assignedDriverPhone =
        ride.assignedDriverPhone ||
        ride.driverPhone ||
        driverObj?.phoneNumber ||
        '';

      const rideRecord = ride as unknown as Record<string, unknown>;
      const checkInRecord = rideCheckIn as unknown as
        | Record<string, unknown>
        | undefined;
      const isRideStarted = Boolean(
        checkInRecord?.started || checkInRecord?.rideStarted,
      );
      const canEditSeats = rideRecord.canEditSeats === true;
      const canEditRide =
        !isArchived &&
        isDriver &&
        !isAssignedDriverAccount &&
        (canEditSeats || (isVendor && !isRideStarted)) &&
        Boolean(resolvedRideId);

      const handleEditRide = () => {
        const vehicleObj = ride.vehicle as
          | { type?: string; seater?: string }
          | undefined;
        const bookedCount = Array.isArray(rideRecord.passengers)
          ? (rideRecord.passengers as Array<{ seatCount?: number }>).reduce(
              (sum, p) => sum + (Number(p?.seatCount) || 1),
              0,
            )
          : 0;
        const offeredTotal =
          Number(rideRecord.totalSeats ?? 0) ||
          Number(ride.availableSeats ?? 0) + bookedCount ||
          bookedCount ||
          1;
        const rawDriverId =
          driverObj?.id !== undefined && driverObj?.id !== null
            ? Number(driverObj.id)
            : null;

        navigate('EditRide', {
          rideId: resolvedRideId,
          totalSeats: offeredTotal,
          bookedSeats: bookedCount,
          canEditSeats,
          vehicleSeater: vehicleObj?.seater || vehicleObj?.type,
          driverId:
            rawDriverId !== null && !Number.isNaN(rawDriverId)
              ? rawDriverId
              : null,
          startTime:
            typeof ride.startTime === 'string' ? ride.startTime : undefined,
          endTime:
            typeof rideRecord.endTime === 'string'
              ? rideRecord.endTime
              : undefined,
        });
      };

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
              !isArchived && (canEditRide || onReportRide) ? (
                <Box flexDirection="row" alignItems="center" gap={scale(8)}>
                  {canEditRide && (
                    <IconButton
                      variant="surface"
                      icon="edit"
                      iconColor={theme.colors.primary}
                      onPress={handleEditRide}
                    />
                  )}
                  {onReportRide && (
                    <IconButton
                      variant="surface"
                      icon="flag"
                      iconColor={theme.colors.error}
                      onPress={onReportRide}
                    />
                  )}
                </Box>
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

                {showCheckIn && rideCheckIn && isDriver && !isCompleted && (
                  <BoardingOtpDriverCard
                    otp={rideCheckIn.boardingCode}
                    verifiedCount={rideCheckIn.checkedInCount}
                    totalPassengers={rideCheckIn.totalPassengers}
                    started={false}
                    completed={isCompleted}
                    onCopyOtp={rideCheckIn.onCopyCode}
                  />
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

                {isVendor && isDriver && !!assignedDriverName && (
                  <Pressable
                    disabled={!assignedDriverId || !handleDriverProfile}
                    onPress={() => handleDriverProfile?.(assignedDriverId)}
                  >
                    <S.SectionCard>
                      <S.SectionLabelRow>
                        <Typography
                          variant="label"
                          size="xs"
                          weight="bold"
                          color="on_surface_variant"
                        >
                          {translations.vendor.assignedDriverTitle.toUpperCase()}
                        </Typography>
                      </S.SectionLabelRow>
                      <Box
                        flexDirection="row"
                        alignItems="center"
                        gap={scale(12)}
                      >
                        <Avatar placeholder={assignedDriverName} size="sm" />
                        <Box flex={1}>
                          <Typography variant="title" size="sm" weight="bold">
                            {assignedDriverName}
                          </Typography>
                          {!!assignedDriverPhone && (
                            <Typography
                              variant="body"
                              size="xs"
                              color="on_surface_variant"
                            >
                              {assignedDriverPhone}
                            </Typography>
                          )}
                        </Box>
                        {!!assignedDriverId && !!handleDriverProfile && (
                          <Icon
                            name="chevron-right"
                            size={moderateScale(20)}
                            color={theme.colors.on_surface_variant}
                          />
                        )}
                      </Box>
                    </S.SectionCard>
                  </Pressable>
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
