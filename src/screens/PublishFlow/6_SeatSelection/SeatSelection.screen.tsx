import React from 'react';
import { SeatSelectionTemplate } from '@/components/templates/SeatSelectionTemplate/SeatSelectionTemplate';
import { useSeatSelection } from './useSeatSelection';

export const SeatSelectionScreen: React.FC = React.memo(() => {
  const {
    flow,
    selectedSeats,
    vehicleType,
    seatIdsLabel,
    onSeatPress,
    maxSeats,
    onIncrementSeat,
    onDecrementSeat,
    vehicles,
    selectedVehicleId,
    onVehicleSelect,
    onAddNewVehicle,
    onBackPress,
    onContinue,
    t,
  } = useSeatSelection();

  return (
    <SeatSelectionTemplate
      flow={flow}
      selectedSeats={selectedSeats}
      vehicleType={vehicleType}
      seatIdsLabel={seatIdsLabel}
      onSeatPress={onSeatPress}
      maxSeats={maxSeats}
      onIncrementSeat={onIncrementSeat}
      onDecrementSeat={onDecrementSeat}
      vehicles={vehicles}
      selectedVehicleId={selectedVehicleId}
      onVehicleSelect={onVehicleSelect}
      onAddNewVehicle={onAddNewVehicle}
      onBackPress={onBackPress}
      onContinue={onContinue}
      t={t}
    />
  );
});

SeatSelectionScreen.displayName = 'SeatSelectionScreen';
