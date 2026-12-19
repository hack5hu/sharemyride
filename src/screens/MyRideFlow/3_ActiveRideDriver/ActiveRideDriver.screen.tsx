import React from 'react';
import { ActiveRideDriverTemplate } from '@/components/templates/ActiveRideDriverTemplate';
import { ActiveRidePassengerTemplate } from '@/components/templates/ActiveRidePassengerTemplate';
import { useActiveRideDriver } from './useActiveRideDriver';

export const ActiveRideDriverScreen: React.FC = React.memo(() => {
  const {
    isPassenger,
    handleBack,
    handleSafetyCenterPress,
    boardingOtp,
    otpStatus,
    enteredOtp,
    verifiedAt,
    attemptsRemaining,
    verifiedCount,
    totalPassengers,
    otpPassengers,
    isOtpLoading,
    isRefreshingOtp,
    isVerifyingOtp,
    otpErrorMessage,
    handleCopyOtp,
    handleRefreshOtp,
    handleRetryOtp,
    handleVerifyOtp,
    handleClearOtpError,
    nextStop,
    groupedStops,
    vehicleInfo,
    handleDriverChatPress,
    handleDriverCallPress,
    passengerEtaMinutes,
    passengerDistanceKm,
    driverDetails,
    passengerTimeline,
    handlePassengerChatPress,
    handlePassengerCallPress,
    nextStopName,
    nextStopLat,
    nextStopLon,
    handleCopyLocation,
    handleOpenMap,
  } = useActiveRideDriver();

  if (isPassenger) {
    return (
      <ActiveRidePassengerTemplate
        onBack={handleBack}
        etaMinutes={passengerEtaMinutes}
        distanceKm={passengerDistanceKm}
        otpStatus={otpStatus}
        enteredOtp={enteredOtp}
        verifiedAt={verifiedAt}
        attemptsRemaining={attemptsRemaining}
        isVerifyingOtp={isVerifyingOtp}
        otpErrorMessage={otpErrorMessage}
        onVerifyOtp={handleVerifyOtp}
        onClearOtpError={handleClearOtpError}
        driver={driverDetails}
        vehicleInfo={vehicleInfo}
        timeline={passengerTimeline}
        onChatPress={handlePassengerChatPress}
        onCallPress={handlePassengerCallPress}
        onSafetyCenterPress={handleSafetyCenterPress}
        nextStopName={nextStopName}
        nextStopLat={nextStopLat}
        nextStopLon={nextStopLon}
        onCopyLocation={handleCopyLocation}
        onOpenMap={handleOpenMap}
      />
    );
  }

  return (
    <ActiveRideDriverTemplate
      onBack={handleBack}
      nextStop={nextStop}
      boardingOtp={boardingOtp}
      verifiedCount={verifiedCount}
      totalPassengers={totalPassengers}
      otpPassengers={otpPassengers}
      isOtpLoading={isOtpLoading}
      isRefreshingOtp={isRefreshingOtp}
      otpErrorMessage={otpErrorMessage}
      onCopyOtp={handleCopyOtp}
      onRefreshOtp={handleRefreshOtp}
      onRetryOtp={handleRetryOtp}
      groupedStops={groupedStops}
      vehicleInfo={vehicleInfo}
      onChatPress={handleDriverChatPress}
      onCallPress={handleDriverCallPress}
      onSafetyCenterPress={handleSafetyCenterPress}
      onCopyLocation={handleCopyLocation}
      onOpenMap={handleOpenMap}
    />
  );
});

ActiveRideDriverScreen.displayName = 'ActiveRideDriverScreen';
