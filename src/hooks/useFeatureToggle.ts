import { useCallback } from 'react';
import { type FeatureToggle } from '@/config/featureToggles';
import { useFeatureToggleStore } from '@/store/useFeatureToggleStore';

/**
 * Atomic selector hook that re-renders only when the requested toggle changes.
 */
export const useFeatureToggle = (key: FeatureToggle): boolean =>
  useFeatureToggleStore(state => {
    if (__DEV__ && typeof state.overrides[key] === 'boolean') {
      return state.overrides[key] as boolean;
    }

    return Boolean(state.toggles[key]);
  });

/**
 * Full feature toggle helper hook for screens needing refresh or multi-checks.
 */
export const useFeatureToggles = () => {
  const toggles = useFeatureToggleStore(state => state.toggles);
  const overrides = useFeatureToggleStore(state => state.overrides);
  const isLoaded = useFeatureToggleStore(state => state.isLoaded);
  const isLoading = useFeatureToggleStore(state => state.isLoading);
  const lastFetchedAt = useFeatureToggleStore(state => state.lastFetchedAt);
  const fetchToggles = useFeatureToggleStore(state => state.fetchToggles);
  const setOverride = useFeatureToggleStore(state => state.setOverride);
  const clearOverrides = useFeatureToggleStore(state => state.clearOverrides);

  const isEnabled = useCallback(
    (key: FeatureToggle): boolean => {
      if (__DEV__ && typeof overrides[key] === 'boolean') {
        return overrides[key] as boolean;
      }

      return Boolean(toggles[key]);
    },
    [overrides, toggles],
  );

  const refreshToggles = useCallback(
    (force = true) => fetchToggles(force),
    [fetchToggles],
  );

  return {
    toggles,
    overrides,
    isLoaded,
    isLoading,
    lastFetchedAt,
    isEnabled,
    refreshToggles,
    setOverride,
    clearOverrides,
  };
};
