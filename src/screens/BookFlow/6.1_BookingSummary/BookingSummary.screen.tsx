import React from 'react';
import { BookingSummaryTemplate } from '@/components/templates/BookingSummaryTemplate';
import { useBookingSummary } from './useBookingSummary';

export const BookingSummaryScreen: React.FC = React.memo(() => {
  const {
    t,
    seatSummaryText,
    dateLabel,
    durationLabel,
    pickup,
    dropoff,
    driver,
    isBooking,
    isVerifying,
    isRecoveryRequired,
    recoveryReference,
    fareUpdated,
    verificationMessage,
    paymentError,
    errorConfirmLabel,
    handleDismissPaymentError,
    handleBack,
    handleConfirmAndPay,
    handleCheckStatus,
  } = useBookingSummary();

  return (
    <BookingSummaryTemplate
      t={t}
      seatSummaryText={seatSummaryText}
      dateLabel={dateLabel}
      durationLabel={durationLabel}
      pickup={pickup}
      dropoff={dropoff}
      driver={driver}
      isBooking={isBooking}
      isVerifying={isVerifying}
      isRecoveryRequired={isRecoveryRequired}
      recoveryReference={recoveryReference}
      fareUpdated={fareUpdated}
      verificationMessage={verificationMessage}
      paymentError={paymentError}
      errorConfirmLabel={errorConfirmLabel}
      onDismissPaymentError={handleDismissPaymentError}
      onBack={handleBack}
      onConfirmAndPay={handleConfirmAndPay}
      onCheckStatus={handleCheckStatus}
    />
  );
});

BookingSummaryScreen.displayName = 'BookingSummaryScreen';
