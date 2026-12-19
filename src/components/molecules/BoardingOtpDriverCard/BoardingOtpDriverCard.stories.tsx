import type { Meta, StoryObj } from '@storybook/react-native';
import { BoardingOtpDriverCard } from './BoardingOtpDriverCard';

const meta: Meta<typeof BoardingOtpDriverCard> = {
  title: 'Molecules/BoardingOtpDriverCard',
  component: BoardingOtpDriverCard,
  args: {
    otp: '482',
    verifiedCount: 1,
    totalPassengers: 3,
    started: false,
    completed: false,
    isLoading: false,
    isStartingRide: false,
    isCompletingRide: false,
    onCopyOtp: () => {},
    onStartRide: () => {},
    onEndRide: () => {},
  },
};

export default meta;
type Story = StoryObj<typeof BoardingOtpDriverCard>;

export const Default: Story = {};

export const Started: Story = {
  args: {
    otp: '482',
    started: true,
    verifiedCount: 2,
    totalPassengers: 3,
    message: 'Ride started. Tell your passengers the ride code: 482',
  },
};

export const Unavailable: Story = {
  args: {
    otp: null,
    errorMessage: 'Unable to fetch ride check-in code right now.',
    onRetry: () => {},
  },
};
