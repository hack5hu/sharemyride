import React from 'react';
import { PaymentRecoveryDialog } from './PaymentRecoveryDialog';
import { usePaymentRecoveryNotice } from './usePaymentRecoveryNotice';

export const PaymentRecoveryNotice = React.memo(() => {
  const { pending, unavailable, loading, dismiss, checkStatus, t, message } =
    usePaymentRecoveryNotice();

  return (
    <PaymentRecoveryDialog
      isVisible={Boolean(pending) || unavailable}
      title={t.recoveryTitle}
      message={unavailable ? t.recoveryUnavailable : message}
      confirmLabel={unavailable ? t.later : t.checkStatus}
      cancelLabel={t.later}
      hideCancel={unavailable}
      isLoading={loading}
      onClose={dismiss}
      onConfirm={unavailable ? dismiss : () => checkStatus()}
    />
  );
});
