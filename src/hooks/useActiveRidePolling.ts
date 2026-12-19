import { useEffect } from 'react';
import { AppState, type AppStateStatus } from 'react-native';
import { AppVisibility } from '@/constants/liveLocation';
import { useAuthStore } from '@/store/useAuthStore';
import { useLiveRideStore } from '@/store/useLiveRideStore';

const POLL_INTERVAL_MS = 30000;

/** Polls /ride/live-status every 30s while authenticated and active (no GPS). */
export const useActiveRidePolling = () => {
  useEffect(() => {
    const store = useLiveRideStore;

    const syncStatus = () => {
      if (!useAuthStore.getState().isAuthenticated) {
        store.getState().resetLiveRide();

        return;
      }
      store.getState().fetchLiveStatus();
    };

    const unsubscribeAuth = useAuthStore.subscribe((state, previous) => {
      const userId = state.user?.userId ?? state.user?.id;
      const previousId = previous.user?.userId ?? previous.user?.id;
      if (!state.isAuthenticated || (previousId && userId !== previousId)) {
        store.getState().resetLiveRide();
      } else if (state.isAuthenticated && !previous.isAuthenticated) {
        store.getState().fetchLiveStatus();
      }
    });

    const subscription = AppState.addEventListener(
      'change',
      (nextState: AppStateStatus) => {
        if (nextState === AppVisibility.ACTIVE) {
          syncStatus();
        }
      },
    );

    const timer = setInterval(() => {
      if (
        AppState.currentState === AppVisibility.ACTIVE &&
        useAuthStore.getState().isAuthenticated
      ) {
        store.getState().fetchLiveStatus();
      }
    }, POLL_INTERVAL_MS);

    syncStatus();

    return () => {
      clearInterval(timer);
      subscription.remove();
      unsubscribeAuth();
    };
  }, []);
};
