import React from 'react';
import {
  ConfirmationModal,
  type ConfirmationModalProps,
} from '@/components/organisms/ConfirmationModal';

export const PaymentRecoveryDialog = React.memo(
  (props: ConfirmationModalProps) => (
    <ConfirmationModal {...props} type="info" />
  ),
);
