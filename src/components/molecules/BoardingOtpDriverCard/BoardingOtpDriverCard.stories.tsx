import type { Meta, StoryObj } from '@storybook/react-native';
import React from 'react';
import { BoardingOtpDriverCard } from './BoardingOtpDriverCard';

const meta: Meta<typeof BoardingOtpDriverCard> = {
  title: 'Molecules/BoardingOtpDriverCard',
  component: BoardingOtpDriverCard,
  args: {
    otp: '482',
    verifiedCount: 1,
    totalPassengers: 3,
    isLoading: false,
    isRefreshing: false,
    onCopyOtp: () => {},
    onRefreshOtp: () => {},
  },
};

export default meta;
type Story = StoryObj<typeof BoardingOtpDriverCard>;

export const Default: Story = {};

export const AllVerified: Story = {
  args: {
    otp: '482',
    verifiedCount: 3,
    totalPassengers: 3,
  },
};

export const Unavailable: Story = {
  args: {
    otp: undefined,
    errorMessage: 'Unable to fetch OTP right now.',
    onRetry: () => {},
  },
};
