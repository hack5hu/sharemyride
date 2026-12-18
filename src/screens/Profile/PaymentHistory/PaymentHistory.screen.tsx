import React from 'react';
import { PaymentHistoryTemplate } from '@/components/templates/PaymentHistoryTemplate';
import { usePaymentHistory } from './usePaymentHistory';

export const PaymentHistoryScreen: React.FC = React.memo(() => {
  const {
    t,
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
  } = usePaymentHistory();

  return (
    <PaymentHistoryTemplate
      t={t}
      items={items}
      summary={summary}
      isLoading={isLoading}
      isRefreshing={isRefreshing}
      isFetchingMore={isFetchingMore}
      onBack={handleBack}
      onRefresh={handleRefresh}
      onLoadMore={handleLoadMore}
      onDownloadInvoice={handleDownloadInvoice}
      onRaiseDispute={handleRaiseDispute}
    />
  );
});

PaymentHistoryScreen.displayName = 'PaymentHistoryScreen';
