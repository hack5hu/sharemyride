import { FlashList } from '@shopify/flash-list';
import React, { useCallback, useMemo } from 'react';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useTheme } from 'styled-components/native';
import { Loader } from '@/components/atoms/Loader';
import { Typography } from '@/components/atoms/Typography';
import { EmptyState } from '@/components/molecules/EmptyState';
import { ScreenShell } from '@/components/molecules/ScreenShell';
import { FeatureToggle } from '@/config/featureToggles';
import { PassbookDirection, PassbookEntryType } from '@/constants/enums';
import { useFeatureToggle } from '@/hooks/useFeatureToggle';
import { type PaymentHistoryItem } from '@/serviceManager/PaymentService';
import { moderateScale, verticalScale } from '@/styles';
import * as S from './PaymentHistoryTemplate.styles';
import { type PaymentHistoryTemplateProps } from './types.d';

type BadgeTone = 'credit' | 'debit' | 'error' | 'info';

const getEntryTone = (item: PaymentHistoryItem): BadgeTone => {
  if (
    item.entryType === PassbookEntryType.NO_SHOW ||
    String(item.status || '').toUpperCase().includes('CANCEL')
  ) {
    return 'error';
  }
  if (item.direction === PassbookDirection.CREDIT) return 'credit';
  if (item.direction === PassbookDirection.INFO) return 'info';

  return 'debit';
};

const getEntryIcon = (tone: BadgeTone): string => {
  if (tone === 'credit') return 'south-west';
  if (tone === 'error') return 'person-off';
  if (tone === 'info') return 'info-outline';

  return 'north-east';
};

const formatAmount = (item: PaymentHistoryItem): string => {
  const num = Number(item.amount || 0).toFixed(0);
  if (item.direction === PassbookDirection.CREDIT) return `+₹${num}`;
  if (item.direction === PassbookDirection.DEBIT) return `-₹${num}`;

  return `₹${num}`;
};

const extractShortRoute = (subtitle?: string): string => {
  if (!subtitle) return '';
  const routePart = subtitle.split('·')[0]?.trim() || '';
  const [from, to] = routePart.split('→').map(s => s.trim());
  if (!from || !to) return routePart;
  const shortFrom = from.split(',')[0].trim();
  const shortTo = to.split(',')[0].trim();

  return `${shortFrom} → ${shortTo}`;
};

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

      const headerElement = useMemo(() => {
        if (!summary) return null;

        const hintParts = [
          summary.cancellationFees > 0
            ? `₹${summary.cancellationFees.toFixed(0)} in cancellation fees`
            : '',
          summary.refundInProgress > 0
            ? `₹${summary.refundInProgress.toFixed(0)} refund on the way`
            : '',
        ].filter(Boolean);

        return (
          <>
            <S.SummaryCard>
              <S.SummaryTop>
                <Typography
                  variant="label"
                  size="xs"
                  color={theme.colors.on_surface_variant}
                >
                  Net Spent
                </Typography>
                <Typography variant="display" size="sm" weight="bold">
                  ₹{summary.netSpent.toFixed(0)}
                </Typography>
                {hintParts.length > 0 && (
                  <Typography
                    variant="body"
                    size="xs"
                    color={theme.colors.on_surface_variant}
                  >
                    {hintParts.join(' · ')}
                  </Typography>
                )}
              </S.SummaryTop>

              <S.SummaryRow>
                <S.SummaryStat>
                  <Typography
                    variant="label"
                    size="xs"
                    color={theme.colors.on_surface_variant}
                  >
                    Paid
                  </Typography>
                  <Typography variant="label" size="md" weight="bold">
                    ₹{summary.totalPaid.toFixed(0)}
                  </Typography>
                </S.SummaryStat>

                <S.SummaryStat>
                  <Typography
                    variant="label"
                    size="xs"
                    color={theme.colors.on_surface_variant}
                  >
                    Refunded
                  </Typography>
                  <Typography
                    variant="label"
                    size="md"
                    weight="bold"
                    color={theme.colors.primary}
                  >
                    ₹{summary.totalRefunded.toFixed(0)}
                  </Typography>
                </S.SummaryStat>

                <S.SummaryStat>
                  <Typography
                    variant="label"
                    size="xs"
                    color={theme.colors.on_surface_variant}
                  >
                    Earned
                  </Typography>
                  <Typography
                    variant="label"
                    size="md"
                    weight="bold"
                    color={theme.colors.primary}
                  >
                    ₹{summary.totalEarned.toFixed(0)}
                  </Typography>
                </S.SummaryStat>
              </S.SummaryRow>
            </S.SummaryCard>

            <S.SectionLabel>
              <Typography
                variant="label"
                size="xs"
                weight="bold"
                color={theme.colors.on_surface_variant}
              >
                TRANSACTIONS
              </Typography>
            </S.SectionLabel>
          </>
        );
      }, [summary, theme.colors]);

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
        ({ item }: { item: PaymentHistoryItem }) => {
          const tone = getEntryTone(item);
          const isInfo = item.entryType === PassbookEntryType.NO_SHOW;
          const iconColor =
            tone === 'credit'
              ? theme.colors.primary
              : tone === 'error'
                ? theme.colors.on_error_container
                : theme.colors.on_surface;
          const amountColor =
            item.direction === PassbookDirection.CREDIT
              ? theme.colors.primary
              : item.direction === PassbookDirection.INFO
                ? theme.colors.on_surface_variant
                : theme.colors.on_surface;
          const showInvoice = isPaymentEnabled && !isInfo;
          const shortRoute = extractShortRoute(item.subtitle);
          const dateStatus = [
            item.departureLabel,
            item.statusLabel || item.status,
          ]
            .filter(Boolean)
            .join(' · ');

          return (
            <S.Card>
              <S.MainRow>
                <S.IconBadge $tone={tone}>
                  <Icon
                    name={getEntryIcon(tone)}
                    size={moderateScale(18)}
                    color={iconColor}
                  />
                </S.IconBadge>

                <S.TextBlock>
                  <Typography
                    variant="title"
                    size="sm"
                    weight="bold"
                    numberOfLines={1}
                  >
                    {item.title || item.routeLabel}
                  </Typography>
                  {!!shortRoute && (
                    <Typography
                      variant="body"
                      size="xs"
                      color={theme.colors.on_surface_variant}
                      numberOfLines={1}
                    >
                      {shortRoute}
                    </Typography>
                  )}
                </S.TextBlock>

                <S.AmountBlock>
                  <Typography
                    variant="title"
                    size="sm"
                    weight="bold"
                    color={amountColor}
                  >
                    {formatAmount(item)}
                  </Typography>
                  {!!item.rideId && (
                    <Typography
                      variant="body"
                      size="xs"
                      color={theme.colors.on_surface_variant}
                    >
                      #{item.rideId}
                    </Typography>
                  )}
                </S.AmountBlock>
              </S.MainRow>

              <S.BottomRow>
                <S.BottomText>
                  <Typography
                    variant="body"
                    size="xs"
                    color={
                      tone === 'error'
                        ? theme.colors.on_error_container
                        : theme.colors.on_surface_variant
                    }
                    numberOfLines={1}
                  >
                    {dateStatus}
                  </Typography>
                </S.BottomText>

                <S.LinksRow>
                  {showInvoice && (
                    <S.LinkButton
                      $variant="primary"
                      onPress={() => onDownloadInvoice(item)}
                    >
                      <Icon
                        name="receipt-long"
                        size={moderateScale(14)}
                        color={theme.colors.primary}
                      />
                      <Typography
                        variant="label"
                        size="xs"
                        weight="bold"
                        color={theme.colors.primary}
                      >
                        Invoice
                      </Typography>
                    </S.LinkButton>
                  )}

                  <S.LinkButton
                    $variant="neutral"
                    onPress={() => onRaiseDispute(item)}
                  >
                    <Icon
                      name="help-outline"
                      size={moderateScale(14)}
                      color={theme.colors.on_surface_variant}
                    />
                    <Typography
                      variant="label"
                      size="xs"
                      weight="bold"
                      color={theme.colors.on_surface_variant}
                    >
                      Help
                    </Typography>
                  </S.LinkButton>
                </S.LinksRow>
              </S.BottomRow>

              {!!(item.note || item.message) && (
                <S.BottomRow>
                  <Typography
                    variant="body"
                    size="xs"
                    color={theme.colors.on_surface_variant}
                    numberOfLines={1}
                  >
                    {item.note || item.message}
                  </Typography>
                </S.BottomRow>
              )}
            </S.Card>
          );
        },
        [isPaymentEnabled, onDownloadInvoice, onRaiseDispute, theme.colors],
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
