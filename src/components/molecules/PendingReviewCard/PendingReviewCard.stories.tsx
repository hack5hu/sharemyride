import { ReviewPromptRole } from '@/utils/pendingReview';
import { PendingReviewCard } from './PendingReviewCard';
import type { Meta, StoryObj } from '@storybook/react-native';

const meta = {
  title: 'Molecules/PendingReviewCard',
  component: PendingReviewCard,
} satisfies Meta<typeof PendingReviewCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const PassengerPrompt: Story = {
  args: {
    review: {
      rideId: 'ride-101',
      isDriver: false,
      role: ReviewPromptRole.PASSENGER,
      targetUserId: 'driver-1',
      targetUserName: 'Sahil Bansal',
    },
    onRatePress: () => {},
    onDismissPress: () => {},
  },
};

export const DriverPrompt: Story = {
  args: {
    review: {
      rideId: 'ride-102',
      isDriver: true,
      role: ReviewPromptRole.DRIVER,
      placeName: 'Noida',
    },
    onRatePress: () => {},
    onDismissPress: () => {},
  },
};
