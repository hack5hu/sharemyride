import { useRoute, useIsFocused } from '@react-navigation/native';
import { useState, useCallback, useMemo, useEffect } from 'react';
import { showNotification } from '@/components/organisms/GlobalNotification/GlobalNotification';
import { type MyRidesTab } from '@/components/organisms/MyRidesHeader/types.d';
import { NotificationType, RideStatus } from '@/constants/enums';
import { useLocale } from '@/constants/localization';
import { useAppNavigation } from '@/hooks/useAppNavigation';
import { useTranslation } from '@/hooks/useTranslation';
import { RideService } from '@/serviceManager/RideService';
import { usePendingReviewStore } from '@/store/usePendingReviewStore';
import { getErrorMessage } from '@/utils/error';
import {
  type PendingReviewInfo,
  type PendingReviewRide,
} from '@/utils/pendingReview';
import { mapBackendRideToUI } from '@/utils/rideMapper';
import { type MyRidesHookData, type RideListItem } from './types.d';
import { useMyRidesActions } from './useMyRidesActions';
import { useMyRidesData, TAB_TO_FILTER } from './useMyRidesData';

export const useMyRides = (): MyRidesHookData => {
  const { t } = useTranslation();
  const { rating: tRating } = useLocale();
  const route = useRoute<any>();
  const initialTab = route.params?.tab || 'upcoming';
  const [activeTab, setActiveTab] = useState<MyRidesTab>(initialTab);

  useEffect(() => {
    if (route.params?.tab) {
      setActiveTab(route.params.tab);
    }
  }, [route.params?.tab]);

  const [isActionLoading, setIsActionLoading] = useState(false);

  const {
    isLoading,
    isRefreshing,
    onRefresh,
    onLoadMore,
    rides,
    fetchInitialRides,
  } = useMyRidesData(activeTab);

  // Auto-switch to requests tab if data exists on first load
  useState(() => {
    if (rides?.[3]?.data?.length > 0) {
      setActiveTab('requests');
    }
  });

  const [confirmModalConfig, setConfirmModalConfig] = useState<{
    isVisible: boolean;
    title: string;
    message: string;
    confirmLabel?: string;
    cancelLabel?: string;
    onConfirm: () => void;
    type?: 'info' | 'danger' | 'warning';
  }>({
    isVisible: false,
    title: '',
    message: '',
    onConfirm: () => {},
  });

  const showConfirm = useCallback((config: any) => {
    setConfirmModalConfig({
      isVisible: true,
      title: config.title,
      message: config.message,
      confirmLabel: config.confirmLabel,
      cancelLabel: config.cancelLabel,
      onConfirm: () => {
        config.onConfirm();
        setConfirmModalConfig(prev => ({ ...prev, isVisible: false }));
      },
      type: config.type,
    });
  }, []);

  const hideConfirmModal = useCallback(() => {
    setConfirmModalConfig(prev => ({ ...prev, isVisible: false }));
  }, []);

  const {
    onRidePress,
    onRemoveDraft,
    onCancelRide,
    onClearDrafts,
    onChatPress,
    drafts,
  } = useMyRidesActions(fetchInitialRides, showConfirm);

  const onTabChange = useCallback((tab: MyRidesTab) => {
    setActiveTab(tab);
  }, []);

  const requestsData = rides?.[3]?.data;
  const mappedRequests = useMemo(
    () =>
      (requestsData || []).map(r =>
        mapBackendRideToUI(r, 'requests' as any, t),
      ),
    [requestsData, t],
  );

  const hasRequests = mappedRequests.length > 0;

  // If on requests tab and requests disappear, switch to upcoming
  useEffect(() => {
    if (activeTab === 'requests' && !hasRequests) {
      setActiveTab('upcoming');
    }
  }, [activeTab, hasRequests]);

  const formattedDrafts = useMemo((): RideListItem[] => {
    return drafts.map(draft => {
      const start = draft.state.startLocation?.name || 'Unknown';
      const end = draft.state.destinationLocation?.name || 'Unknown';
      const dateStr = draft.state.departureDate
        ? new Date(draft.state.departureDate).toLocaleDateString()
        : 'No date';

      return {
        id: draft.id,
        title: `${start} to ${end}`,
        subtitle: `Draft • ${dateStr}`,
        price: draft.state.fullJourneyPrice
          ? `₹${draft.state.fullJourneyPrice}`
          : draft.state.price
          ? `₹${draft.state.price}`
          : '₹0',
        type: 'draft' as const,
      };
    });
  }, [drafts]);

  const upcomingData = rides?.[1]?.data;
  const mappedUpcoming = useMemo(
    () => (upcomingData || []).map(r => mapBackendRideToUI(r, 'upcoming', t)),
    [upcomingData, t],
  );

  const archiveListData = rides?.[2]?.data;
  const mappedArchive = useMemo(
    () => (archiveListData || []).map(r => mapBackendRideToUI(r, 'archive', t)),
    [archiveListData, t],
  );

  const getTabData = useCallback(
    (tab: MyRidesTab) => {
      if (tab === 'drafts') return formattedDrafts;
      if (tab === 'requests') return mappedRequests;

      const allRides = tab === 'upcoming' ? mappedUpcoming : mappedArchive;

      return [...allRides].sort((a, b) => {
        const timeA = a.rawDate?.getTime() || 0;
        const timeB = b.rawDate?.getTime() || 0;

        return tab === 'upcoming' ? timeA - timeB : timeB - timeA;
      });
    },
    [mappedUpcoming, mappedArchive, mappedRequests, formattedDrafts],
  );

  const onAcceptBooking = useCallback(
    async (id: string) => {
      setIsActionLoading(true);
      try {
        await RideService.acceptBooking(id);
        showNotification(
          NotificationType.SUCCESS,
          t('notification.defaultSuccessTitle'),
          t('notification.bookingAccepted'),
        );
        onRefresh();
      } catch (error: any) {
        console.error('Failed to accept booking:', error);
        showNotification(
          NotificationType.ERROR,
          t('notification.defaultErrorTitle'),
          getErrorMessage(error, t('notification.defaultErrorMessage')),
        );
      } finally {
        setIsActionLoading(false);
      }
    },
    [onRefresh, t],
  );

  const onRejectBooking = useCallback(
    async (id: string) => {
      setIsActionLoading(true);
      try {
        await RideService.rejectBooking(id);
        showNotification(
          NotificationType.SUCCESS,
          t('notification.defaultSuccessTitle'),
          t('notification.bookingRejected'),
        );
        onRefresh();
      } catch (error: any) {
        console.error('Failed to reject booking:', error);
        showNotification(
          NotificationType.ERROR,
          t('notification.defaultErrorTitle'),
          getErrorMessage(error, t('notification.defaultErrorMessage')),
        );
      } finally {
        setIsActionLoading(false);
      }
    },
    [onRefresh, t],
  );

  const isFocused = useIsFocused();
  const { navigate } = useAppNavigation();

  const archiveData = rides?.[2]?.data;
  const pendingReview = usePendingReviewStore(state => state.pendingReview);
  const pendingReviews = usePendingReviewStore(state => state.pendingReviews);
  const pendingReviewCount = usePendingReviewStore(
    state => state.pendingCount,
  );
  const syncFromRides = usePendingReviewStore(state => state.syncFromRides);
  const dismissReview = usePendingReviewStore(state => state.dismissReview);
  const refreshPendingReviews = usePendingReviewStore(state => state.refresh);

  useEffect(() => {
    if (Array.isArray(archiveData)) {
      syncFromRides(archiveData as PendingReviewRide[]);
    }
  }, [archiveData, syncFromRides]);

  useEffect(() => {
    if (isFocused) {
      refreshPendingReviews();
    }
  }, [isFocused, refreshPendingReviews]);

  const onRateReview = useCallback(
    (review: PendingReviewInfo) => {
      if (review.isDriver) {
        navigate('RideDetails', {
          rideId: review.rideId,
          status: RideStatus.COMPLETED,
        });

        return;
      }

      navigate('Rating', {
        rideId: review.rideId,
        targetUserId: review.targetUserId || 'driver-1',
        targetUserName: review.targetUserName || tRating.defaultDriverName,
        targetUserRole: 'DRIVER',
        targetUserAvatar: review.targetUserAvatar,
      });
    },
    [navigate, tRating.defaultDriverName],
  );

  const onDismissReview = useCallback(
    (rideId: string) => {
      dismissReview(rideId);
    },
    [dismissReview],
  );

  return {
    activeTab,
    isLoading,
    isRefreshing,
    isActionLoading,
    onTabChange,
    onRidePress,
    onRemoveDraft,
    onCancelRide,
    onClearDrafts,
    onChatPress,
    onRefresh,
    onLoadMore,
    hasMore: TAB_TO_FILTER[activeTab]
      ? rides?.[TAB_TO_FILTER[activeTab]!]?.hasMore
      : false,
    getTabData,
    drafts,
    mappedRequests,
    hasRequests,
    pendingReview,
    pendingReviews,
    pendingReviewCount,
    onRateReview,
    onDismissReview,
    onMenuPress: () => {},
    onProfilePress: () => {},
    onAcceptRide: onAcceptBooking,
    onRejectRide: onRejectBooking,
    confirmModalConfig,
    hideConfirmModal,
  };
};
