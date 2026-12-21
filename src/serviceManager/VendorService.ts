import { API_ENDPOINTS } from '@/constants/apiEndpoints';
import axiosClient from './axiosClient';

export interface VendorDriver {
  id: number;
  name: string;
  phoneNumber: string;
  upcomingRides?: number;
  available?: boolean;
}

export interface VendorDriverPayload {
  name: string;
  phoneNumber: string;
}

export const VendorService = {
  getDrivers: async (params?: {
    startTime?: string;
    endTime?: string;
  }): Promise<VendorDriver[]> => {
    const query: string[] = [];
    if (params?.startTime) {
      query.push(`startTime=${encodeURIComponent(params.startTime)}`);
    }
    if (params?.endTime) {
      query.push(`endTime=${encodeURIComponent(params.endTime)}`);
    }
    const url = query.length
      ? `${API_ENDPOINTS.VENDOR.DRIVERS}?${query.join('&')}`
      : API_ENDPOINTS.VENDOR.DRIVERS;
    const response = await axiosClient.get<VendorDriver[]>(url);

    return response.data;
  },

  addDriver: async (payload: VendorDriverPayload): Promise<VendorDriver> => {
    const response = await axiosClient.post<VendorDriver>(
      API_ENDPOINTS.VENDOR.DRIVERS,
      payload,
    );

    return response.data;
  },

  updateDriver: async (
    driverId: number | string,
    payload: VendorDriverPayload,
  ): Promise<VendorDriver> => {
    const response = await axiosClient.put<VendorDriver>(
      API_ENDPOINTS.VENDOR.DRIVER(driverId),
      payload,
    );

    return response.data;
  },

  deleteDriver: async (driverId: number | string): Promise<void> => {
    await axiosClient.delete(API_ENDPOINTS.VENDOR.DRIVER(driverId));
  },
};
