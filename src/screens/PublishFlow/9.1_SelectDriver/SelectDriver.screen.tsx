import React from 'react';
import { SelectDriverTemplate } from '@/components/templates/SelectDriverTemplate';
import { useSelectDriver } from './useSelectDriver';

export const SelectDriverScreen: React.FC = React.memo(() => {
  const {
    drivers,
    selectedDriverId,
    searchQuery,
    isLoading,
    confirmLabel,
    handleSearchChange,
    handleSelectDriver,
    handleConfirm,
    handleBack,
  } = useSelectDriver();

  return (
    <SelectDriverTemplate
      drivers={drivers}
      selectedDriverId={selectedDriverId}
      searchQuery={searchQuery}
      isLoading={isLoading}
      confirmLabel={confirmLabel}
      onSearchChange={handleSearchChange}
      onSelectDriver={handleSelectDriver}
      onConfirm={handleConfirm}
      onBack={handleBack}
    />
  );
});

SelectDriverScreen.displayName = 'SelectDriverScreen';
