import React, { memo } from 'react';
import { EditRideTemplate } from '@/components/templates/EditRideTemplate';
import { useEditRide } from './useEditRide';

export const EditRideScreen: React.FC = memo(() => {
  const {
    canEditSeats,
    totalSeats,
    minSeats,
    maxSeats,
    bookedSeats,
    handleIncrementSeats,
    handleDecrementSeats,
    isVendor,
    drivers,
    selectedDriverId,
    isLoadingDrivers,
    handleSelectDriver,
    hasChanges,
    isSaving,
    handleBack,
    handleSave,
  } = useEditRide();

  return (
    <EditRideTemplate
      canEditSeats={canEditSeats}
      totalSeats={totalSeats}
      minSeats={minSeats}
      maxSeats={maxSeats}
      bookedSeats={bookedSeats}
      onIncrementSeats={handleIncrementSeats}
      onDecrementSeats={handleDecrementSeats}
      isVendor={isVendor}
      drivers={drivers}
      selectedDriverId={selectedDriverId}
      isLoadingDrivers={isLoadingDrivers}
      onSelectDriver={handleSelectDriver}
      hasChanges={hasChanges}
      isSaving={isSaving}
      onBack={handleBack}
      onSave={handleSave}
    />
  );
});

EditRideScreen.displayName = 'EditRideScreen';
