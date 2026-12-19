import React from 'react';
import { RideCheckInTemplate } from '@/components/templates/RideCheckInTemplate';
import { useRideCheckInScreen } from './useRideCheckInScreen';

export const RideCheckInScreen: React.FC = React.memo(() => {
  const {
    isLoading,
    isRefreshing,
    isDriver,
    isCompleted,
    vehicle,
    driver,
    timelinePoints,
    rideCheckIn,
    handleBack,
    handleRefresh,
    handleChatPress,
    handleCallPress,
    handleDriverProfile,
    handleDriverChat,
    handleDriverCall,
  } = useRideCheckInScreen();

  return (
    <RideCheckInTemplate
      isLoading={isLoading}
      isRefreshing={isRefreshing}
      isDriver={isDriver}
      isCompleted={isCompleted}
      vehicle={vehicle}
      driver={driver}
      timelinePoints={timelinePoints}
      rideCheckIn={rideCheckIn}
      onBack={handleBack}
      onRefresh={handleRefresh}
      onChatPress={handleChatPress}
      onCallPress={handleCallPress}
      onDriverProfile={handleDriverProfile}
      onDriverChat={handleDriverChat}
      onDriverCall={handleDriverCall}
    />
  );
});

RideCheckInScreen.displayName = 'RideCheckInScreen';
