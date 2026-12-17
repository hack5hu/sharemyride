import React from 'react';
import { CancelBookingTemplate } from '@/components/templates/CancelBookingTemplate';
import { useCancelBooking } from './useCancelBooking';

export const CancelBookingScreen: React.FC = React.memo(() => {
  const {
    t,
    estimatedRefundText,
    reasons,
    selectedReasonId,
    otherReasonText,
    isCancelling,
    handleSelectReason,
    handleOtherReasonChange,
    handleConfirmCancel,
    handleBack,
  } = useCancelBooking();

  return (
    <CancelBookingTemplate
      t={t}
      estimatedRefundText={estimatedRefundText}
      reasons={reasons}
      selectedReasonId={selectedReasonId}
      otherReasonText={otherReasonText}
      isCancelling={isCancelling}
      onSelectReason={handleSelectReason}
      onOtherReasonChange={handleOtherReasonChange}
      onConfirmCancel={handleConfirmCancel}
      onBack={handleBack}
    />
  );
});

CancelBookingScreen.displayName = 'CancelBookingScreen';
