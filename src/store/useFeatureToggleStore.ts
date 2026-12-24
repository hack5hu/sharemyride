import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import {
  FEATURE_TOGGLE_CACHE_TTL_MS,
  type FeatureToggle,
  type FeatureToggleMap,
  type FeatureToggleOverrides,
  normalizeFeatureToggles,
} from '@/config/featureToggles';
import { FeatureToggleService } from '@/serviceManager/FeatureToggleService';
import { Logger } from '@/utils/logger';
import { mmkvStorage } from '@/utils/storage';

interface FeatureToggleState {
  toggles: FeatureToggleMap;
  overrides: FeatureToggleOverrides;
  driverCancellationFeePercent: number | null;
  isLoaded: boolean;
  isLoading: boolean;
  lastFetchedAt: number | null;
  fetchToggles: (force?: boolean) => Promise<void>;
  isEnabled: (key: FeatureToggle) => boolean;
  getAllToggles: () => FeatureToggleMap;
  setOverride: (key: FeatureToggle, value: boolean | undefined) => void;
  clearOverrides: () => void;
  resetToggles: () => void;
}

const resolveToggleValue = (
  key: FeatureToggle,
  toggles: FeatureToggleMap,
  overrides: FeatureToggleOverrides,
): boolean => {
  if (__DEV__ && typeof overrides[key] === 'boolean') {
    return overrides[key] as boolean;
  }

  return Boolean(toggles[key]);
};

export const useFeatureToggleStore = create<FeatureToggleState>()(
  persist(
    (set, get) => ({
      toggles: {},
      overrides: {},
      driverCancellationFeePercent: null,
      isLoaded: false,
      isLoading: false,
      lastFetchedAt: null,

      fetchToggles: async (force = false) => {
        const { isLoading, lastFetchedAt } = get();
        if (isLoading) return;

        if (
          !force &&
          lastFetchedAt &&
          Date.now() - lastFetchedAt < FEATURE_TOGGLE_CACHE_TTL_MS
        ) {
          return;
        }

        set({ isLoading: true });
        try {
          const raw = await FeatureToggleService.fetchFeatureToggles();
          const normalized = normalizeFeatureToggles(raw);
          const cancellationFees =
            raw &&
            !Array.isArray(raw) &&
            typeof raw === 'object' &&
            'cancellationFees' in raw
              ? raw.cancellationFees
              : undefined;
          const feePercent =
            cancellationFees &&
            typeof cancellationFees === 'object' &&
            'driver' in cancellationFees &&
            typeof cancellationFees.driver === 'number'
              ? cancellationFees.driver
              : null;
          set({
            toggles: normalized,
            driverCancellationFeePercent: feePercent,
            isLoaded: true,
            lastFetchedAt: Date.now(),
          });
        } catch (error) {
          Logger.warn(
            '[FeatureToggles] Failed to fetch remote toggles, using cached/default values:',
            error,
          );
          set({ isLoaded: true });
        } finally {
          set({ isLoading: false });
        }
      },

      isEnabled: key =>
        resolveToggleValue(key, get().toggles, get().overrides),

      getAllToggles: () => {
        const { toggles, overrides } = get();
        if (!__DEV__) return { ...toggles };

        return { ...toggles, ...overrides };
      },

      setOverride: (key, value) => {
        set(state => {
          const nextOverrides = { ...state.overrides };
          if (value === undefined) {
            delete nextOverrides[key];
          } else {
            nextOverrides[key] = value;
          }

          return { overrides: nextOverrides };
        });
      },

      clearOverrides: () => set({ overrides: {} }),

      resetToggles: () =>
        set({
          toggles: {},
          overrides: {},
          isLoaded: false,
          isLoading: false,
          lastFetchedAt: null,
        }),
    }),
    {
      name: 'feature-toggle-storage',
      storage: createJSONStorage(() => mmkvStorage),
      partialize: state => ({
        toggles: state.toggles,
        overrides: state.overrides,
        lastFetchedAt: state.lastFetchedAt,
      }),
    },
  ),
);
