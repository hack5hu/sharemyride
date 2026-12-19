import { ReviewPromptRole } from '@/utils/pendingReview';
import { RideListHeader } from './RideListHeader';
import type { Meta, StoryObj } from '@storybook/react-native';

const meta = {
  title: 'Organisms/RideListHeader',
  component: RideListHeader,
} satisfies Meta<typeof RideListHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    onClearDrafts: () => {},
    activeTab: 'upcoming',
    draftsCount: 5,
    requests: [],
  },
};

export const ArchiveWithPendingReview: Story = {
  args: {
    onClearDrafts: () => {},
    activeTab: 'archive',
    draftsCount: 0,
    requests: [],
    pendingReview: {
      rideId: 'ride-101',
      isDriver: false,
      role: ReviewPromptRole.PASSENGER,
      targetUserId: 'driver-1',
      targetUserName: 'Sahil Bansal',
    },
    onRatePress: () => {},
    onDismissReview: () => {},
  },
};
