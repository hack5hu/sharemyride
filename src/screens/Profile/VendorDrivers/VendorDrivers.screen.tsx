import React from 'react';
import { VendorDriversTemplate } from '@/components/templates/VendorDriversTemplate';
import { useVendorDrivers } from './useVendorDrivers';

export const VendorDriversScreen: React.FC = React.memo(() => {
  const {
    drivers,
    isLoading,
    isSubmitting,
    isDeleting,
    name,
    phoneNumber,
    editingDriver,
    driverToDelete,
    formError,
    handleChangeName,
    handleChangePhone,
    handleSubmit,
    handleStartEdit,
    handleCancelEdit,
    handleDelete,
    handleConfirmDelete,
    handleCloseDeleteModal,
    handleRefresh,
    handleBack,
  } = useVendorDrivers();

  return (
    <VendorDriversTemplate
      drivers={drivers}
      isLoading={isLoading}
      isSubmitting={isSubmitting}
      isDeleting={isDeleting}
      name={name}
      phoneNumber={phoneNumber}
      editingDriver={editingDriver}
      driverToDelete={driverToDelete}
      formError={formError}
      onChangeName={handleChangeName}
      onChangePhone={handleChangePhone}
      onSubmit={handleSubmit}
      onStartEdit={handleStartEdit}
      onCancelEdit={handleCancelEdit}
      onDelete={handleDelete}
      onConfirmDelete={handleConfirmDelete}
      onCloseDeleteModal={handleCloseDeleteModal}
      onRefresh={handleRefresh}
      onBack={handleBack}
    />
  );
});

VendorDriversScreen.displayName = 'VendorDriversScreen';
