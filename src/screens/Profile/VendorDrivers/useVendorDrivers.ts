import { useFocusEffect } from '@react-navigation/native';
import { useCallback, useState } from 'react';
import { showNotification } from '@/components/organisms/GlobalNotification/GlobalNotification';
import { NotificationType } from '@/constants/enums';
import { useLocale } from '@/constants/localization';
import { useAppNavigation } from '@/hooks/useAppNavigation';
import {
  VendorService,
  type VendorDriver,
} from '@/serviceManager/VendorService';
import { getErrorMessage } from '@/utils/error';

export const useVendorDrivers = () => {
  const { goBack } = useAppNavigation();
  const { vendor: tVendor, common: tCommon } = useLocale();
  const [drivers, setDrivers] = useState<VendorDriver[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [name, setName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [editingDriver, setEditingDriver] = useState<VendorDriver | null>(null);
  const [driverToDelete, setDriverToDelete] = useState<VendorDriver | null>(
    null,
  );
  const [isDeleting, setIsDeleting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const fetchDrivers = useCallback(async () => {
    setIsLoading(true);
    try {
      const list = await VendorService.getDrivers();
      setDrivers(Array.isArray(list) ? list : []);
    } catch (error) {
      showNotification(
        NotificationType.ERROR,
        tCommon.error,
        getErrorMessage(error, tVendor.errorLoadDrivers),
      );
    } finally {
      setIsLoading(false);
    }
  }, [tCommon.error, tVendor.errorLoadDrivers]);

  useFocusEffect(
    useCallback(() => {
      fetchDrivers();
    }, [fetchDrivers]),
  );

  const handleCancelEdit = useCallback(() => {
    setEditingDriver(null);
    setName('');
    setPhoneNumber('');
    setFormError(null);
  }, []);

  const handleStartEdit = useCallback((driver: VendorDriver) => {
    setEditingDriver(driver);
    setName(driver.name ?? '');
    setPhoneNumber((driver.phoneNumber ?? '').replace(/\D/g, '').slice(-10));
    setFormError(null);
  }, []);

  const handleChangePhone = useCallback((value: string) => {
    setPhoneNumber(value.replace(/\D/g, '').slice(0, 10));
    setFormError(null);
  }, []);

  const handleChangeName = useCallback((value: string) => {
    setName(value);
    setFormError(null);
  }, []);

  const handleSubmit = useCallback(async () => {
    const trimmedName = name.trim();
    const trimmedPhone = phoneNumber.trim();
    if (!trimmedName) {
      setFormError(tVendor.errorNameRequired);

      return;
    }
    if (trimmedPhone.length !== 10) {
      setFormError(tVendor.errorInvalidPhone);

      return;
    }

    setIsSubmitting(true);
    setFormError(null);
    try {
      if (editingDriver) {
        await VendorService.updateDriver(editingDriver.id, {
          name: trimmedName,
          phoneNumber: trimmedPhone,
        });
        showNotification(
          NotificationType.SUCCESS,
          tVendor.successUpdatedTitle,
          tVendor.successUpdatedMessage,
        );
      } else {
        await VendorService.addDriver({
          name: trimmedName,
          phoneNumber: trimmedPhone,
        });
        showNotification(
          NotificationType.SUCCESS,
          tVendor.successAddedTitle,
          tVendor.successAddedMessage,
        );
      }
      handleCancelEdit();
      await fetchDrivers();
    } catch (error) {
      const errorMessage = getErrorMessage(error, tVendor.errorSaveDriver);
      setFormError(errorMessage);
      showNotification(NotificationType.ERROR, tCommon.error, errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  }, [
    editingDriver,
    fetchDrivers,
    handleCancelEdit,
    name,
    phoneNumber,
    tCommon.error,
    tVendor.errorInvalidPhone,
    tVendor.errorNameRequired,
    tVendor.errorSaveDriver,
    tVendor.successAddedMessage,
    tVendor.successAddedTitle,
    tVendor.successUpdatedMessage,
    tVendor.successUpdatedTitle,
  ]);

  const handleDelete = useCallback((driver: VendorDriver) => {
    setDriverToDelete(driver);
  }, []);

  const handleCloseDeleteModal = useCallback(() => {
    if (isDeleting) return;
    setDriverToDelete(null);
  }, [isDeleting]);

  const handleConfirmDelete = useCallback(async () => {
    if (!driverToDelete || isDeleting) return;
    setIsDeleting(true);
    try {
      await VendorService.deleteDriver(driverToDelete.id);
      setDriverToDelete(null);
      showNotification(
        NotificationType.SUCCESS,
        tVendor.successRemovedTitle,
        tVendor.successRemovedMessage,
      );
      await fetchDrivers();
    } catch (error) {
      const errorMessage = getErrorMessage(error, tVendor.errorRemoveDriver);
      setDriverToDelete(null);
      setFormError(errorMessage);
      showNotification(
        NotificationType.ERROR,
        tVendor.cannotRemoveTitle,
        errorMessage,
      );
    } finally {
      setIsDeleting(false);
    }
  }, [
    driverToDelete,
    fetchDrivers,
    isDeleting,
    tVendor.cannotRemoveTitle,
    tVendor.errorRemoveDriver,
    tVendor.successRemovedMessage,
    tVendor.successRemovedTitle,
  ]);

  return {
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
    handleRefresh: fetchDrivers,
    handleBack: goBack,
  };
};
