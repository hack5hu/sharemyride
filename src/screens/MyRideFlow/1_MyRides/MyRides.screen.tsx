import { FlashList } from '@shopify/flash-list';
import React, { useCallback, memo, useMemo, useRef, useEffect } from 'react';
import {
  ActivityIndicator,
  Dimensions,
  RefreshControl,
} from 'react-native';
import styled, { useTheme } from 'styled-components/native';
import { Box } from '@/components/atoms/Box';
import { Loader } from '@/components/atoms/Loader';
import { EmptyState } from '@/components/molecules/EmptyState';
import { BottomNav } from '@/components/organisms/BottomNav';
import { ConfirmationModal } from '@/components/organisms/ConfirmationModal';
import { MyRidesHeader } from '@/components/organisms/MyRidesHeader';
import { RideItem } from '@/components/organisms/RideItem';
import { RideListHeader } from '@/components/organisms/RideListHeader';
import { MyRidesTemplate } from '@/components/templates/MyRidesTemplate';
import { useLocale } from '@/constants/localization';
import { useTranslation } from '@/hooks/useTranslation';
import { scale, verticalScale } from '@/styles';
import { type PendingReviewInfo } from '@/utils/pendingReview';
import { useMyRides } from './useMyRides';

const USER_AVATAR =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuDExpYK8xVP2mpLZ72YLG07-Nvi79pQHHE3Bf4HEGBRuFOCym2D4P_hlE3flaGGaR4XKpWguxkVxRruV_VNmRQoLa2Sg179Af0ZYu5OuAE0XnhnyKnoGtEty2IKdSCPEpm4wlGP2YlXb08qxB2BkWjHpVIUO0XH8BgWiYyR4o6Ku2xPiwHS4dYGdV-aBsCeqKoBrDgJExj0TgYQDrb9mu-4Y4YSLPxze3tWxwjfF5l8SSkYi3zPx0RDth6HTJ54yE4zdBFrhiC14HB5';
const SCREEN_WIDTH = Dimensions.get('window').width;

const PagerScrollView = styled.ScrollView<{
  ref?: React.RefObject<{
    scrollTo: (opts: { x: number; animated?: boolean }) => void;
  } | null>;
}>`
  flex: 1;
`;

export const MyRidesScreen: React.FC = memo(() => {
  const { t } = useTranslation();
  const { rating: tRating } = useLocale();
  const theme = useTheme();
  const {
    activeTab,
    onTabChange,
    onAcceptRide,
    onRejectRide,
    onRidePress,
    onChatPress,
    onRemoveDraft,
    onCancelRide,
    onClearDrafts,
    onRefresh,
    onLoadMore,
    isRefreshing,
    isLoading,
    isActionLoading,
    getTabData,
    drafts,
    hasRequests,
    mappedRequests,
    pendingReview,
    pendingReviews = [],
    pendingReviewCount = 0,
    onRateReview,
    onDismissReview,
    confirmModalConfig,
    hideConfirmModal,
  } = useMyRides();

  const pagerRef = useRef<{
    scrollTo: (opts: { x: number; animated?: boolean }) => void;
  } | null>(null);

  const TABS = useMemo(() => {
    const all = ['requests', 'upcoming', 'drafts', 'archive'] as const;

    return all.filter(tab => tab !== 'requests' || hasRequests);
  }, [hasRequests]);

  // Sync tab clicks to horizontal scroll
  useEffect(() => {
    const index = TABS.indexOf(activeTab as any);
    if (index >= 0 && pagerRef.current) {
      pagerRef.current.scrollTo({ x: index * SCREEN_WIDTH, animated: true });
    }
  }, [activeTab, TABS]);

  const onMomentumScrollEnd = useCallback(
    (e: any) => {
      const index = Math.round(e.nativeEvent.contentOffset.x / SCREEN_WIDTH);
      const newTab = TABS[index];
      if (newTab && newTab !== activeTab) {
        onTabChange(newTab);
      }
    },
    [TABS, activeTab, onTabChange],
  );

  const pendingReviewMap = useMemo(() => {
    const map = new Map<string, PendingReviewInfo>();
    pendingReviews.forEach(review => {
      map.set(review.rideId, review);
    });

    return map;
  }, [pendingReviews]);

  const renderItem = useCallback(
    ({ item, activeTab: tab }: { item: any; activeTab: string }) => {
      const lookupId = String(item.rideId ?? item.id ?? '');
      const reviewForItem =
        tab === 'archive' ? pendingReviewMap.get(lookupId) : undefined;
      const rateLabel = reviewForItem
        ? reviewForItem.isDriver
          ? tRating.rateRidersShort
          : tRating.rateDriverShort
        : undefined;

      return (
        <RideItem
          item={item}
          activeTab={tab as any}
          onRidePress={onRidePress}
          onChatPress={onChatPress}
          onCancelRide={onCancelRide}
          onRemoveDraft={onRemoveDraft}
          onAcceptRide={onAcceptRide}
          onRejectRide={onRejectRide}
          isActionLoading={isActionLoading}
          needsRating={Boolean(reviewForItem)}
          rateLabel={rateLabel}
          onRatePress={
            reviewForItem && onRateReview
              ? () => onRateReview(reviewForItem)
              : undefined
          }
        />
      );
    },
    [
      pendingReviewMap,
      tRating.rateRidersShort,
      tRating.rateDriverShort,
      onRidePress,
      onChatPress,
      onCancelRide,
      onRemoveDraft,
      onAcceptRide,
      onRejectRide,
      isActionLoading,
      onRateReview,
    ],
  );

  const renderTabContent = useCallback(
    ({ item: tab }: { item: (typeof TABS)[number] }) => {
      const data = getTabData(tab);

      const iconMap: Record<string, string> = {
        upcoming: 'event-note',
        requests: 'person-add',
        drafts: 'edit-note',
        archive: 'inventory',
      };

      const emptyComponent = (
        <EmptyState
          icon={iconMap[tab] || 'inventory'}
          title={t(
            `myRides.no${tab.charAt(0).toUpperCase() + tab.slice(1)}Title`,
          )}
          description={t(
            `myRides.no${tab.charAt(0).toUpperCase() + tab.slice(1)}Desc`,
          )}
        />
      );

      const listHeader = (
        <RideListHeader
          activeTab={tab}
          draftsCount={drafts?.length || 0}
          onClearDrafts={onClearDrafts}
          requests={mappedRequests}
        />
      );

      const footerComponent =
        isLoading && !isRefreshing && tab === activeTab ? (
          <Box paddingVertical={verticalScale(20)} alignItems="center">
            <ActivityIndicator color={theme.colors.primary} />
          </Box>
        ) : null;

      return (
        <Box style={{ width: SCREEN_WIDTH, flex: 1 }}>
          <FlashList
            data={data}
            renderItem={({ item }) => renderItem({ item, activeTab: tab })}
            keyExtractor={item => item.id}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{
              paddingHorizontal: scale(24),
              paddingBottom: verticalScale(120),
            }}
            ListHeaderComponent={listHeader}
            ListEmptyComponent={emptyComponent}
            ListFooterComponent={footerComponent}
            onEndReached={tab === activeTab ? onLoadMore : undefined}
            onEndReachedThreshold={0.5}
            refreshControl={
              <RefreshControl
                refreshing={isRefreshing && tab === activeTab}
                onRefresh={onRefresh}
                tintColor={theme.colors.primary}
                colors={[theme.colors.primary]}
              />
            }
          />
        </Box>
      );
    },
    [
      getTabData,
      drafts?.length,
      mappedRequests,
      isLoading,
      isRefreshing,
      activeTab,
      theme.colors.primary,
      t,
      onClearDrafts,
      renderItem,
      onLoadMore,
      onRefresh,
    ],
  );

  return (
    <>
      <MyRidesTemplate
        header={
          <MyRidesHeader
            activeTab={activeTab}
            onTabChange={onTabChange}
            onMenuPress={() => {}}
            onProfilePress={() => {}}
            userAvatarUri={USER_AVATAR}
            hasRequests={hasRequests}
            pendingReviewCount={pendingReviewCount}
            pendingReview={pendingReview}
            onRateReview={onRateReview}
            onDismissReview={onDismissReview}
          />
        }
        bottomNav={<BottomNav activeTab="MY_RIDES" />}
      >
        <PagerScrollView
          ref={pagerRef}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onMomentumScrollEnd={onMomentumScrollEnd}
        >
          {TABS.map(tab => (
            <React.Fragment key={tab}>
              {renderTabContent({ item: tab })}
            </React.Fragment>
          ))}
        </PagerScrollView>
      </MyRidesTemplate>
      <Loader visible={isActionLoading} />
      {confirmModalConfig.isVisible && (
        <ConfirmationModal
          isVisible={confirmModalConfig.isVisible}
          onClose={hideConfirmModal}
          onConfirm={confirmModalConfig.onConfirm}
          title={confirmModalConfig.title}
          message={confirmModalConfig.message}
          confirmLabel={confirmModalConfig.confirmLabel}
          cancelLabel={confirmModalConfig.cancelLabel}
          type={confirmModalConfig.type}
        />
      )}
    </>
  );
});
