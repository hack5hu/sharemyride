import { useCallback, useEffect, useState } from 'react';
import { showNotification } from '@/components/organisms/GlobalNotification/GlobalNotification';
import {
  NotificationType,
  PassbookEntryType,
  TicketCategory,
} from '@/constants/enums';
import { useAppNavigation } from '@/hooks/useAppNavigation';
import { useTranslation } from '@/hooks/useTranslation';
import {
  PaymentService,
  type PassbookEntryApi,
  type PaymentHistoryItem,
} from '@/serviceManager/PaymentService';
import { useAuthStore } from '@/store/useAuthStore';
import { formatDateSafely } from '@/utils/date';
import { generateAndShareInvoicePdf } from '@/utils/invoicePdf';
import { Logger } from '@/utils/logger';

const PAGE_SIZE = 20;

const paiseToRupees = (value?: number): number =>
  typeof value === 'number' ? value / 100 : 0;

const mapPassbookEntryToItem = (
  entry: PassbookEntryApi,
): PaymentHistoryItem => {
  const amountRupees = paiseToRupees(entry.amount);
  const isRefund = entry.type === PassbookEntryType.REFUND;

  return {
    id: entry.entryId,
    bookingId: entry.bookingId,
    rideId: String(entry.rideId),
    amount: amountRupees,
    currency: 'INR',
    status: entry.status,
    statusLabel: entry.statusLabel || entry.status,
    paymentMethod: entry.paymentMode || 'ONLINE',
    paidAt: entry.date,
    routeLabel: entry.subtitle || entry.title,
    departureLabel: entry.date
      ? formatDateSafely(
          entry.date,
          {
            weekday: 'short',
            day: 'numeric',
            month: 'short',
            year: 'numeric',
          },
          '',
          false,
        )
      : undefined,
    refundAmount: isRefund ? amountRupees : undefined,
    message: entry.note ?? undefined,
    entryType: entry.type,
    direction: entry.direction,
    title: entry.title,
    subtitle: entry.subtitle,
    note: entry.note,
  };
};

export interface PaymentHistorySummary {
  totalPaid: number;
  totalRefunded: number;
  totalEarned: number;
  netSpent: number;
  cancellationFees: number;
  refundInProgress: number;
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
        const res = await PaymentService.getPassbook(targetPage, PAGE_SIZE);
        const mapped = (res.entries || []).map(mapPassbookEntryToItem);

        setItems(prev => (targetPage === 0 ? mapped : [...prev, ...mapped]));
        setPage(res.currentPage ?? targetPage);
        setHasMore((res.currentPage ?? targetPage) + 1 < (res.totalPages ?? 1));

        const s = res.summary;
        if (s) {
          setSummary({
            totalPaid: paiseToRupees(s.paidOnline) + paiseToRupees(s.paidInCash),
            totalRefunded: paiseToRupees(s.refunded),
            totalEarned: paiseToRupees(s.totalEarned),
            netSpent: paiseToRupees(s.netSpent),
            cancellationFees: paiseToRupees(s.cancellationFees),
            refundInProgress: paiseToRupees(s.refundInProgress),
            totalElements: res.totalElements || mapped.length,
          });
        }
      } catch (error) {
        Logger.error('[Passbook] Failed to load passbook:', error);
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
        Logger.error('[Passbook] Generate/share PDF invoice error:', error);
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
