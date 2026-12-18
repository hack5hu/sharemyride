import {
  type RawFeatureTogglePayload,
} from '@/config/featureToggles';
import { API_ENDPOINTS } from '@/constants/apiEndpoints';
import axiosClient from './axiosClient';

export const FeatureToggleService = {
  fetchFeatureToggles: async (): Promise<RawFeatureTogglePayload> => {
    const response = await axiosClient.get<RawFeatureTogglePayload>(
      API_ENDPOINTS.CONFIG.FEATURE_TOGGLES,
    );

    return response.data;
  },
};
