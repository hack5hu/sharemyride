import { addSeconds, format } from 'date-fns';
import { create } from 'zustand';
import {
  VendorService,
  type VendorDriver,
} from '@/serviceManager/VendorService';

export interface DriverWindowParams {
  startTime?: string;
  endTime?: string;
}

export const computeDriverWindow = (
  departureDate: string | null,
  departureTime: string | null,
  durationSeconds?: number,
): DriverWindowParams => {
  if (!departureDate || !departureTime) return {};
  const match = departureTime.match(/^(\d{1,2}):(\d{2}) (AM|PM)$/);
  if (!match) return {};
  const dateObj = new Date(departureDate);
  if (Number.isNaN(dateObj.getTime())) return {};
  const hours = (Number(match[1]) % 12) + (match[3] === 'PM' ? 12 : 0);
  dateObj.setHours(hours, Number(match[2]), 0, 0);

  return {
    startTime: format(dateObj, "yyyy-MM-dd'T'HH:mm:ss"),
    endTime: format(
      addSeconds(dateObj, durationSeconds || 3600),
      "yyyy-MM-dd'T'HH:mm:ss",
    ),
  };
};

interface VendorDriversState {
  drivers: VendorDriver[];
  isLoading: boolean;
  lastWindowKey: string | null;
  fetchDrivers: (params?: DriverWindowParams) => Promise<VendorDriver[]>;
  reset: () => void;
}

export const useVendorDriversStore = create<VendorDriversState>(set => ({
  drivers: [],
  isLoading: false,
  lastWindowKey: null,
  fetchDrivers: async params => {
    const windowKey = `${params?.startTime || ''}|${params?.endTime || ''}`;
    set({ isLoading: true });
    try {
      const list = await VendorService.getDrivers(params);
      const normalized = Array.isArray(list) ? list : [];
      set({ drivers: normalized, lastWindowKey: windowKey, isLoading: false });

      return normalized;
    } catch (error) {
      set({ isLoading: false });
      throw error;
    }
  },
  reset: () => set({ drivers: [], isLoading: false, lastWindowKey: null }),
}));
