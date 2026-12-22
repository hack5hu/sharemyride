import { CheckInRole } from '@/constants/enums';
import { ActiveRideCarousel } from './ActiveRideCarousel';
import type { Meta, StoryObj } from '@storybook/react-native';

const meta = {
  title: 'Molecules/ActiveRideCarousel',
  component: ActiveRideCarousel,
} satisfies Meta<typeof ActiveRideCarousel>;

export default meta;
type Story = StoryObj<typeof meta>;

export const SingleRide: Story = {
  args: {
    rides: [
      {
        rideId: 'ride-1',
        role: CheckInRole.DRIVER,
        routeLabel: 'Mathura → Gurugram',
      },
    ],
    onPressRide: () => {},
  },
};

export const MultipleRides: Story = {
  args: {
    rides: [
      {
        rideId: 'ride-1',
        role: CheckInRole.DRIVER,
        routeLabel: 'Mathura → Gurugram',
      },
      {
        rideId: 'ride-2',
        role: CheckInRole.PASSENGER,
        routeLabel: 'Noida → Agra',
      },
      {
        rideId: 'ride-3',
        role: CheckInRole.DRIVER,
        routeLabel: 'Delhi → Jaipur',
      },
    ],
    onPressRide: () => {},
  },
};
