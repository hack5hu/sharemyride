import type { VendorDriver } from '@/serviceManager/VendorService';

export interface VendorDriversTemplateProps {
  drivers: VendorDriver[];
  isLoading: boolean;
  isSubmitting: boolean;
  isDeleting: boolean;
  name: string;
  phoneNumber: string;
  editingDriver: VendorDriver | null;
  driverToDelete: VendorDriver | null;
  formError: string | null;
  onChangeName: (value: string) => void;
  onChangePhone: (value: string) => void;
  onSubmit: () => void;
  onStartEdit: (driver: VendorDriver) => void;
  onCancelEdit: () => void;
  onDelete: (driver: VendorDriver) => void;
  onConfirmDelete: () => void;
  onCloseDeleteModal: () => void;
  onRefresh: () => void;
  onBack: () => void;
}
