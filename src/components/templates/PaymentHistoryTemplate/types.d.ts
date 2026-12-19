import { type PaymentHistoryTranslations } from '@/constants/localization/types';
import { type PaymentHistoryItem } from '@/serviceManager/PaymentService';

export interface PaymentHistorySummaryData {
  totalPaid: number;
  totalRefunded: number;
  totalEarned: number;
  netSpent: number;
  cancellationFees: number;
  refundInProgress: number;
  totalElements: number;
}

export interface PaymentHistoryTemplateProps {
  t: PaymentHistoryTranslations;
  items: PaymentHistoryItem[];
  summary?: PaymentHistorySummaryData | null;
  isLoading: boolean;
  isRefreshing: boolean;
  isFetchingMore: boolean;
  onBack: () => void;
  onRefresh: () => void;
  onLoadMore: () => void;
  onDownloadInvoice: (item: PaymentHistoryItem) => void;
  onRaiseDispute: (item: PaymentHistoryItem) => void;
}
