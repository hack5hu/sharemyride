import { type Meta, type StoryObj } from '@storybook/react-native';
import { en } from '@/constants/localization/en';
import { PaymentRecoveryDialog } from './PaymentRecoveryDialog';

const meta = {
  title: 'Organisms/PaymentRecoveryNotice',
  component: PaymentRecoveryDialog,
} satisfies Meta<typeof PaymentRecoveryDialog>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Pending: Story = {
  args: {
    isVisible: true,
    title: en.bookingSummary.recoveryTitle,
    message: en.bookingSummary.recoveryMessage,
    confirmLabel: en.bookingSummary.checkStatus,
    cancelLabel: en.bookingSummary.later,
    onClose: () => undefined,
    onConfirm: () => undefined,
  },
};
