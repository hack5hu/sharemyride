import type { VendorDriver } from '@/serviceManager/VendorService';

export interface EditRideTemplateProps {
  canEditSeats: boolean;
  totalSeats: number;
  minSeats: number;
  maxSeats: number;
  bookedSeats: number;
  onIncrementSeats: () => void;
  onDecrementSeats: () => void;
  isVendor: boolean;
  drivers: VendorDriver[];
  selectedDriverId: number | null;
  isLoadingDrivers: boolean;
  onSelectDriver: (driver: VendorDriver | null) => void;
  hasChanges: boolean;
  isSaving: boolean;
  onBack: () => void;
  onSave: () => void;
}
