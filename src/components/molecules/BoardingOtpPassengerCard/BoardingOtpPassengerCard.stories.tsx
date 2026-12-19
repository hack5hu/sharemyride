import type { Meta, StoryObj } from '@storybook/react-native';
import { BoardingOtpStatus } from '@/constants/enums';
import { BoardingOtpPassengerCard } from './BoardingOtpPassengerCard';

const meta: Meta<typeof BoardingOtpPassengerCard> = {
  title: 'Molecules/BoardingOtpPassengerCard',
  component: BoardingOtpPassengerCard,
  args: {
    status: BoardingOtpStatus.PENDING,
    onVerifyOtp: () => {},
  },
};

export default meta;
type Story = StoryObj<typeof BoardingOtpPassengerCard>;

export const Default: Story = {};

export const InvalidAttempt: Story = {
  args: {
    status: BoardingOtpStatus.INVALID,
    attemptsRemaining: 2,
    errorMessage: 'Incorrect OTP. Please ask your driver and try again.',
  },
};

export const Verified: Story = {
  args: {
    status: BoardingOtpStatus.VERIFIED,
    enteredOtp: '482',
    verifiedAt: '2026-12-20T09:15:00.000Z',
  },
};
