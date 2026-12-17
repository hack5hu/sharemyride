import React from 'react';
import { PaymentHistoryTemplate } from '@/components/templates/PaymentHistoryTemplate';
import { usePaymentHistory } from './usePaymentHistory';

export const PaymentHistoryScreen: React.FC = React.memo(() => {
  const {
    t,
    items,
    isLoading,
    handleBack,
    handleDownloadInvoice,
    handleRaiseDispute,
  } = usePaymentHistory();

  return (
    <PaymentHistoryTemplate
      t={t}
      items={items}
      isLoading={isLoading}
      onBack={handleBack}
      onDownloadInvoice={handleDownloadInvoice}
      onRaiseDispute={handleRaiseDispute}
    />
  );
});

PaymentHistoryScreen.displayName = 'PaymentHistoryScreen';
