import { useCallback, useEffect, useState } from 'react';
import { showNotification } from '@/components/organisms/GlobalNotification/GlobalNotification';
import { NotificationType, TicketCategory } from '@/constants/enums';
import { useAppNavigation } from '@/hooks/useAppNavigation';
import { useTranslation } from '@/hooks/useTranslation';
import {
  PaymentService,
  type PaymentHistoryApiItem,
  type PaymentHistoryItem,
} from '@/serviceManager/PaymentService';
import { useAuthStore } from '@/store/useAuthStore';
import { formatDateSafely } from '@/utils/date';
import { generateAndShareInvoicePdf } from '@/utils/invoicePdf';
import { Logger } from '@/utils/logger';

const PAGE_SIZE = 15;

const paiseToRupees = (value?: number): number | undefined =>
  typeof value === 'number' ? value / 100 : undefined;

const mapApiPaymentToItem = (
  item: PaymentHistoryApiItem,
): PaymentHistoryItem => {
  const origin = item.sourceStopName || 'Pickup';
  const dest = item.destinationStopName || 'Dropoff';
  const departureIso = item.rideStartTime || item.paidAt;

  return {
    id: `${item.paymentId}-${item.bookingId}`,
    bookingId: item.bookingId,
    rideId: String(item.rideId),
    paymentId: item.paymentId,
    orderId: item.orderId,
    amount: (item.amount || 0) / 100,
    currency: item.currency || 'INR',
    status: item.status,
    statusLabel: item.statusLabel,
    bookingStatus: item.bookingStatus,
    paymentMethod: 'Razorpay',
    paidAt: item.paidAt,
    routeLabel: `${origin} → ${dest}`,
    departureLabel: departureIso
      ? formatDateSafely(
          departureIso,
          { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' },
          '',
          false,
        )
      : undefined,
    seatCount: item.seatCount || 1,
    netAmount: paiseToRupees(item.netAmount),
    refundAmount: paiseToRupees(item.refundAmount),
    cancellationFee: paiseToRupees(item.cancellationFee),
    cancellationFeePercent: item.cancellationFeePercent,
    refundStatus: item.refundStatus,
    razorpayRefundId: item.razorpayRefundId,
    refundedAt: item.refundedAt,
    message: item.message,
  };
};

export interface PaymentHistorySummary {
  totalPaid: number;
  totalRefunded: number;
  totalElements: number;
}

export const usePaymentHistory = () => {
  const { goBack, navigate } = useAppNavigation();
  const { t, translations } = useTranslation();
  const user = useAuthStore(state => state.user);

  const [items, setItems] = useState<PaymentHistoryItem[]>([]);
  const [summary, setSummary] = useState<PaymentHistorySummary | null>(null);
  const [page, setPage] = useState(0);
  const [hasMore, setHasMore] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isFetchingMore, setIsFetchingMore] = useState(false);

  const fetchPage = useCallback(
    async (targetPage: number, mode: 'initial' | 'refresh' | 'more') => {
      if (mode === 'initial') setIsLoading(true);
      if (mode === 'refresh') setIsRefreshing(true);
      if (mode === 'more') setIsFetchingMore(true);

      try {
        const res = await PaymentService.getPaymentHistory(
          targetPage,
          PAGE_SIZE,
        );
        const mapped = (res.payments || []).map(mapApiPaymentToItem);

        setItems(prev => (targetPage === 0 ? mapped : [...prev, ...mapped]));
        setPage(res.currentPage ?? targetPage);
        setHasMore((res.currentPage ?? targetPage) + 1 < (res.totalPages ?? 1));
        setSummary({
          totalPaid: (res.totalPaid || 0) / 100,
          totalRefunded: (res.totalRefunded || 0) / 100,
          totalElements: res.totalElements || mapped.length,
        });
      } catch (error) {
        Logger.error('[PaymentHistory] Failed to load history:', error);
        if (targetPage === 0) {
          showNotification(
            NotificationType.ERROR,
            t('common.error'),
            t('notification.defaultErrorMessage'),
          );
        }
      } finally {
        setIsLoading(false);
        setIsRefreshing(false);
        setIsFetchingMore(false);
      }
    },
    [t],
  );

  useEffect(() => {
    fetchPage(0, 'initial');
  }, [fetchPage]);

  const handleRefresh = useCallback(() => {
    fetchPage(0, 'refresh');
  }, [fetchPage]);

  const handleLoadMore = useCallback(() => {
    if (!hasMore || isLoading || isFetchingMore || isRefreshing) return;
    fetchPage(page + 1, 'more');
  }, [fetchPage, hasMore, isFetchingMore, isLoading, isRefreshing, page]);

  const handleDownloadInvoice = useCallback(
    async (item: PaymentHistoryItem) => {
      try {
        await generateAndShareInvoicePdf({
          ...item,
          passengerName: user?.name,
          passengerPhone: user?.phoneNumber || user?.phone,
        });
      } catch (error) {
        Logger.error('[PaymentHistory] Generate/share PDF invoice error:', error);
        showNotification(
          NotificationType.ERROR,
          t('common.error'),
          t('notification.defaultErrorMessage'),
        );
      }
    },
    [t, user?.name, user?.phone, user?.phoneNumber],
  );

  const handleRaiseDispute = useCallback(
    (item: PaymentHistoryItem) => {
      navigate('Suggestions', {
        initialCategory: TicketCategory.REPORT_ISSUE_BUG,
        initialSummary: t('rideDetails.disputeSummaryPrefix').replace(
          '{bookingId}',
          item.bookingId,
        ),
        initialDescription: t('rideDetails.disputeDescriptionTemplate')
          .replace('{rideId}', item.rideId)
          .replace('{bookingId}', item.bookingId)
          .replace('{amount}', Number(item.amount || 0).toFixed(0)),
      });
    },
    [navigate, t],
  );

  const handleBack = useCallback(() => goBack(), [goBack]);

  return {
    t: translations.paymentHistory,
    items,
    summary,
    isLoading,
    isRefreshing,
    isFetchingMore,
    handleBack,
    handleRefresh,
    handleLoadMore,
    handleDownloadInvoice,
    handleRaiseDispute,
  };
};
