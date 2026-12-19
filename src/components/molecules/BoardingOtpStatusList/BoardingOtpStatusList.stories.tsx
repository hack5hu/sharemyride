import type { Meta, StoryObj } from '@storybook/react-native';
import { BoardingOtpStatus } from '@/constants/enums';
import { BoardingOtpStatusList } from './BoardingOtpStatusList';

const meta: Meta<typeof BoardingOtpStatusList> = {
  title: 'Molecules/BoardingOtpStatusList',
  component: BoardingOtpStatusList,
  args: {
    passengers: [
      {
        bookingId: 'b-1',
        userId: 'u-1',
        name: 'Ritik Kumar',
        pickupLocation: 'Rajiv Chowk Metro Gate 2',
        seatCount: 1,
        status: BoardingOtpStatus.VERIFIED,
        enteredOtp: '482',
        verifiedAt: '2026-12-20T09:12:00.000Z',
      },
      {
        bookingId: 'b-2',
        userId: 'u-2',
        name: 'Priya Sharma',
        pickupLocation: 'Noida Sector 18',
        seatCount: 1,
        status: BoardingOtpStatus.INVALID,
        enteredOtp: '419',
      },
      {
        bookingId: 'b-3',
        userId: 'u-3',
        name: 'Aman Verma',
        pickupLocation: 'Botanical Garden',
        seatCount: 1,
        status: BoardingOtpStatus.PENDING,
      },
    ],
  },
};

export default meta;
type Story = StoryObj<typeof BoardingOtpStatusList>;

export const Default: Story = {};

export const Empty: Story = {
  args: {
    passengers: [],
  },
};
