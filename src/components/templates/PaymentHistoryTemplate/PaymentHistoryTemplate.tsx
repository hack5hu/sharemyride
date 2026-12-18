import { FlashList } from '@shopify/flash-list';
import React, { useCallback, useMemo } from 'react';
import { useTheme } from 'styled-components/native';
import { Button } from '@/components/atoms/Button';
import { Loader } from '@/components/atoms/Loader';
import { Typography } from '@/components/atoms/Typography';
import { EmptyState } from '@/components/molecules/EmptyState';
import { ScreenShell } from '@/components/molecules/ScreenShell';
import { FeatureToggle } from '@/config/featureToggles';
import { useFeatureToggle } from '@/hooks/useFeatureToggle';
import { type PaymentHistoryItem } from '@/serviceManager/PaymentService';
import { verticalScale } from '@/styles';
import * as S from './PaymentHistoryTemplate.styles';
import { type PaymentHistoryTemplateProps } from './types.d';

export const PaymentHistoryTemplate: React.FC<PaymentHistoryTemplateProps> =
  React.memo(
    ({
      t,
      items,
      summary,
      isLoading,
      isRefreshing,
      isFetchingMore,
      onBack,
      onRefresh,
      onLoadMore,
      onDownloadInvoice,
      onRaiseDispute,
    }) => {
      const theme = useTheme();
      const isPaymentEnabled = useFeatureToggle(FeatureToggle.PAYMENT_GATEWAY);
      const isInvoiceEnabled = useFeatureToggle(FeatureToggle.INVOICE_DOWNLOAD);
      const isDisputeEnabled = useFeatureToggle(FeatureToggle.PAYMENT_DISPUTE);
      const showInvoice = isPaymentEnabled && isInvoiceEnabled;
      const showDispute = isPaymentEnabled && isDisputeEnabled;

      const headerElement = useMemo(() => {
        if (!summary) return null;

        return (
          <S.SummaryStrip>
            <S.SummaryTile>
              <Typography
                variant="label"
                size="xs"
                color={theme.colors.on_surface_variant}
              >
                Total Paid
              </Typography>
              <Typography variant="title" size="md" weight="bold">
                ₹{summary.totalPaid.toFixed(0)}
              </Typography>
            </S.SummaryTile>
            <S.SummaryTile>
              <Typography
                variant="label"
                size="xs"
                color={theme.colors.on_surface_variant}
              >
                Total Refunded
              </Typography>
              <Typography
                variant="title"
                size="md"
                weight="bold"
                color={theme.colors.primary}
              >
                ₹{summary.totalRefunded.toFixed(0)}
              </Typography>
            </S.SummaryTile>
          </S.SummaryStrip>
        );
      }, [summary, theme.colors.on_surface_variant, theme.colors.primary]);

      const footerElement = useMemo(
        () =>
          isFetchingMore ? (
            <S.FooterLoader>
              <Loader size="small" />
            </S.FooterLoader>
          ) : null,
        [isFetchingMore],
      );

      const renderItem = useCallback(
        ({ item }: { item: PaymentHistoryItem }) => (
          <S.Card>
            <S.TopRow>
              <S.RouteBox>
                <Typography
                  variant="title"
                  size="sm"
                  weight="bold"
                  numberOfLines={1}
                >
                  {item.routeLabel}
                </Typography>
                {item.departureLabel ? (
                  <Typography
                    variant="body"
                    size="xs"
                    color={theme.colors.on_surface_variant}
                  >
                    {item.departureLabel}
                  </Typography>
                ) : null}
              </S.RouteBox>
              <S.StatusBadge>
                <Typography
                  variant="label"
                  size="xs"
                  weight="bold"
                  color={theme.colors.on_primary_fixed_variant}
                >
                  {item.statusLabel || item.status}
                </Typography>
              </S.StatusBadge>
            </S.TopRow>

            <Typography variant="title" size="md" weight="bold">
              ₹{Number(item.amount || 0).toFixed(0)}
            </Typography>

            <S.MetaGrid>
              <S.MetaRow>
                <Typography
                  variant="label"
                  size="xs"
                  color={theme.colors.on_surface_variant}
                >
                  {t.bookingIdLabel}
                </Typography>
                <Typography variant="label" size="xs" weight="semibold">
                  {item.bookingId}
                </Typography>
              </S.MetaRow>
              {item.paymentId ? (
                <S.MetaRow>
                  <Typography
                    variant="label"
                    size="xs"
                    color={theme.colors.on_surface_variant}
                  >
                    {t.paymentIdLabel}
                  </Typography>
                  <Typography variant="label" size="xs" weight="semibold">
                    {item.paymentId}
                  </Typography>
                </S.MetaRow>
              ) : null}
              {item.seatCount ? (
                <S.MetaRow>
                  <Typography
                    variant="label"
                    size="xs"
                    color={theme.colors.on_surface_variant}
                  >
                    {t.seatsLabel}
                  </Typography>
                  <Typography variant="label" size="xs" weight="semibold">
                    {item.seatCount}
                  </Typography>
                </S.MetaRow>
              ) : null}
              {item.refundAmount !== undefined && item.refundAmount > 0 ? (
                <S.MetaRow>
                  <Typography
                    variant="label"
                    size="xs"
                    color={theme.colors.on_surface_variant}
                  >
                    Refunded
                  </Typography>
                  <Typography
                    variant="label"
                    size="xs"
                    weight="bold"
                    color={theme.colors.primary}
                  >
                    ₹{item.refundAmount.toFixed(0)}
                  </Typography>
                </S.MetaRow>
              ) : null}
            </S.MetaGrid>

            {item.message ? (
              <S.RefundNote>
                <Typography
                  variant="body"
                  size="xs"
                  color={theme.colors.on_secondary_fixed}
                >
                  {item.message}
                </Typography>
              </S.RefundNote>
            ) : null}

            {(showInvoice || showDispute) && (
              <S.ActionsRow>
                {showInvoice && (
                  <S.ActionPrimary>
                    <Button
                      variant="outline"
                      icon="receipt-long"
                      iconPosition="left"
                      onPress={() => onDownloadInvoice(item)}
                    >
                      {t.downloadInvoice}
                    </Button>
                  </S.ActionPrimary>
                )}
                {showDispute && (
                  <S.ActionSecondary>
                    <Button
                      variant="secondary"
                      onPress={() => onRaiseDispute(item)}
                    >
                      {t.raiseDispute}
                    </Button>
                  </S.ActionSecondary>
                )}
              </S.ActionsRow>
            )}
          </S.Card>
        ),
        [onDownloadInvoice, onRaiseDispute, showDispute, showInvoice, t, theme],
      );

      return (
        <S.Root>
          <ScreenShell title={t.headerTitle} onBack={onBack}>
            {isLoading ? (
              <Loader message={t.loadingText} />
            ) : items.length === 0 ? (
              <EmptyState
                icon="receipt-long"
                title={t.emptyTitle}
                description={t.emptyDesc}
              />
            ) : (
              <S.ListContainer>
                <FlashList
                  data={items}
                  renderItem={renderItem}
                  keyExtractor={item => item.id}
                  ListHeaderComponent={headerElement}
                  ListFooterComponent={footerElement}
                  onEndReached={onLoadMore}
                  onEndReachedThreshold={0.4}
                  refreshing={isRefreshing}
                  onRefresh={onRefresh}
                  contentContainerStyle={{
                    paddingTop: verticalScale(12),
                    paddingBottom: verticalScale(32),
                  }}
                />
              </S.ListContainer>
            )}
          </ScreenShell>
        </S.Root>
      );
    },
  );

PaymentHistoryTemplate.displayName = 'PaymentHistoryTemplate';
