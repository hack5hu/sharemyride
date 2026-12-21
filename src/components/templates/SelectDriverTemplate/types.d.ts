import type { VendorDriver } from '@/serviceManager/VendorService';

export interface SelectDriverTemplateProps {
  drivers: VendorDriver[];
  selectedDriverId: number | null;
  searchQuery: string;
  isLoading: boolean;
  confirmLabel?: string;
  onSearchChange: (value: string) => void;
  onSelectDriver: (driver: VendorDriver | null) => void;
  onBack: () => void;
  onConfirm: () => void;
  onAddDriver?: () => void;
}
