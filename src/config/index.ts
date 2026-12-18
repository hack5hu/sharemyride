import { type FeatureToggle } from '@/config/featureToggles';
import { useFeatureToggleStore } from '@/store/useFeatureToggleStore';

export * from './featureToggles';

/** Imperative check for services, utils, and callbacks. */
export const isFeatureEnabled = (key: FeatureToggle): boolean =>
  useFeatureToggleStore.getState().isEnabled(key);

/** Returns true only if every given feature toggle is enabled. */
export const areFeaturesEnabled = (keys: readonly FeatureToggle[]): boolean =>
  keys.every(key => useFeatureToggleStore.getState().isEnabled(key));

/** Returns true if at least one given feature toggle is enabled. */
export const isAnyFeatureEnabled = (keys: readonly FeatureToggle[]): boolean =>
  keys.some(key => useFeatureToggleStore.getState().isEnabled(key));

/** Triggers a remote toggle refresh (respects cache TTL unless force=true). */
export const refreshFeatureToggles = (force = false): Promise<void> =>
  useFeatureToggleStore.getState().fetchToggles(force);
