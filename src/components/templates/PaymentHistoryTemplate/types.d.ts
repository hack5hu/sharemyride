import { type PaymentHistoryTranslations } from '@/constants/localization/types';
import { type PaymentHistoryItem } from '@/serviceManager/PaymentService';

export interface PaymentHistoryTemplateProps {
  t: PaymentHistoryTranslations;
  items: PaymentHistoryItem[];
  isLoading: boolean;
  onBack: () => void;
  onDownloadInvoice: (item: PaymentHistoryItem) => void;
  onRaiseDispute: (item: PaymentHistoryItem) => void;
}
