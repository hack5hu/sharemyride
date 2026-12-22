import { type Meta, type StoryObj } from '@storybook/react-native';
import React from 'react';
import { PassengerManagement } from './PassengerManagement';

const meta = {
  title: 'Organisms/PassengerManagement',
  component: PassengerManagement,
} satisfies Meta<typeof PassengerManagement>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    isDriver: false,
    seatsLeft: 0,
    passengers: [
      {
        id: '1',
        name: 'Seven',
        segment: 'Dholi Pyau → Gurugram',
        seatsBooked: 1,
      },
      {
        id: '2',
        name: 'Eight',
        segment: 'Dholi Pyau → Gurugram',
        seatsBooked: 1,
      },
      {
        id: '3',
        name: 'Sahil Bansal',
        segment: 'Dholi Pyau → Gurugram',
        seatsBooked: 1,
      },
    ],
  },
};
