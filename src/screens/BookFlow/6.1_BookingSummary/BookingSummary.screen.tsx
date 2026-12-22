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
    verificationMessage,
    paymentError,
    errorConfirmLabel,
    handleDismissPaymentError,
    handleBack,
    handleConfirmAndPay,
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
      verificationMessage={verificationMessage}
      paymentError={paymentError}
      errorConfirmLabel={errorConfirmLabel}
      onDismissPaymentError={handleDismissPaymentError}
      onBack={handleBack}
      onConfirmAndPay={handleConfirmAndPay}
    />
  );
});

BookingSummaryScreen.displayName = 'BookingSummaryScreen';
