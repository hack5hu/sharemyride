import type { Meta, StoryObj } from '@storybook/react-native';
import {
  BoardedBy,
  BoardingOtpStatus,
  TripCheckInStatus,
} from '@/constants/enums';
import { BoardingOtpStatusList } from './BoardingOtpStatusList';

const meta: Meta<typeof BoardingOtpStatusList> = {
  title: 'Molecules/BoardingOtpStatusList',
  component: BoardingOtpStatusList,
  args: {
    onToggleBoarded: () => {},
    passengers: [
      {
        bookingId: 'b-1',
        userId: 'u-1',
        name: 'Rahul',
        pickupLocation: 'Rajiv Chowk Metro Gate 2',
        seatCount: 1,
        seats: ['2A'],
        checkedIn: true,
        boardedBy: BoardedBy.PASSENGER,
        tripStatus: TripCheckInStatus.CHECKED_IN,
        status: BoardingOtpStatus.VERIFIED,
        verifiedAt: '2026-12-20T09:12:00.000Z',
      },
      {
        bookingId: 'b-2',
        userId: 'u-2',
        name: 'Priya',
        pickupLocation: 'Noida Sector 18',
        seatCount: 1,
        seats: ['2B'],
        checkedIn: false,
        boardedBy: null,
        tripStatus: TripCheckInStatus.WAITING,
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
