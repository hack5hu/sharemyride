import { FlashList } from '@shopify/flash-list';
import React, { useCallback } from 'react';
import { useTheme } from 'styled-components/native';
import { Button } from '@/components/atoms/Button';
import { Loader } from '@/components/atoms/Loader';
import { Typography } from '@/components/atoms/Typography';
import { EmptyState } from '@/components/molecules/EmptyState';
import { ScreenShell } from '@/components/molecules/ScreenShell';
import { type PaymentHistoryItem } from '@/serviceManager/PaymentService';
import { verticalScale } from '@/styles';
import * as S from './PaymentHistoryTemplate.styles';
import { type PaymentHistoryTemplateProps } from './types.d';

export const PaymentHistoryTemplate: React.FC<PaymentHistoryTemplateProps> =
  React.memo(
    ({
      t,
      items,
      isLoading,
      onBack,
      onDownloadInvoice,
      onRaiseDispute,
    }) => {
      const theme = useTheme();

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
                  {item.status}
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
              {item.driverName ? (
                <S.MetaRow>
                  <Typography
                    variant="label"
                    size="xs"
                    color={theme.colors.on_surface_variant}
                  >
                    {t.hostLabel}
                  </Typography>
                  <Typography variant="label" size="xs" weight="semibold">
                    {item.driverName}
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
            </S.MetaGrid>

            <S.ActionsRow>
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
              <S.ActionSecondary>
                <Button
                  variant="secondary"
                  onPress={() => onRaiseDispute(item)}
                >
                  {t.raiseDispute}
                </Button>
              </S.ActionSecondary>
            </S.ActionsRow>
          </S.Card>
        ),
        [onDownloadInvoice, onRaiseDispute, t, theme],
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
