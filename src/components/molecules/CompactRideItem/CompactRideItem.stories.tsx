import { CompactRideItem } from './CompactRideItem';
import type { Meta, StoryObj } from '@storybook/react-native';

const meta = {
  title: 'Molecules/CompactRideItem',
  component: CompactRideItem,
} satisfies Meta<typeof CompactRideItem>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: 'Mathura → Noida',
    subtitle: '18 Dec 2026',
    price: '₹320',
    type: 'archive',
    statusTag: 'Completed',
    onPress: () => {},
  },
};

export const NeedsRating: Story = {
  args: {
    title: 'Mathura → Noida',
    subtitle: '18 Dec 2026',
    price: '₹320',
    type: 'archive',
    statusTag: 'Completed',
    needsRating: true,
    rateLabel: 'Rate Driver',
    onRatePress: () => {},
    onPress: () => {},
  },
};
