import '../testSupport/paymentTestSetup';
import ReactTestRenderer, {
  act,
  type ReactTestRenderer as Renderer,
} from 'react-test-renderer';
import { usePaymentRecoveryNotice } from '@/components/organisms/PaymentRecoveryNotice/usePaymentRecoveryNotice';
import { BookingPaymentStatus, PaymentStatus } from '@/constants/enums';
import { navigationRef } from '@/navigation/navigationService';
import {
  clearPendingPayment,
  getPendingPayment,
  savePendingPayment,
  type PendingPayment,
} from '@/serviceManager/paymentRecoveryStore';
import { PaymentService } from '@/serviceManager/PaymentService';

jest.mock('@/navigation/navigationService', () => ({
  navigationRef: {
    isReady: () => true,
    getCurrentRoute: () => ({ name: 'MyRides' }),
    resetRoot: jest.fn(),
  },
}));

const pending: PendingPayment = {
  bookingId: 'booking-1',
  paymentRequired: true,
  quotedAmount: 500,
  confirmation: { rideId: 'ride-1' },
};

let renderer: Renderer;
let notice: ReturnType<typeof usePaymentRecoveryNotice>;

const mountNotice = async () => {
  const Notice = () => {
    notice = usePaymentRecoveryNotice();

    return null;
  };
  await act(async () => {
    renderer = ReactTestRenderer.create(<Notice />);
  });
};

beforeEach(async () => {
  await clearPendingPayment('user-1');
  jest.clearAllMocks();
  savePendingPayment('user-1', pending);
});

afterEach(async () => {
  if (renderer) {
    await act(async () => {
      renderer.unmount();
    });
  }
  await clearPendingPayment('user-1');
});

it('offers recovery on startup and opens confirmation when the booking is confirmed', async () => {
  jest.mocked(PaymentService.getPaymentStatus).mockResolvedValue({
    bookingId: 'booking-1',
    bookingStatus: BookingPaymentStatus.CONFIRMED,
    paymentStatus: PaymentStatus.PAID,
    paid: true,
    amount: 50000,
  });
  await mountNotice();
  expect(PaymentService.getPaymentStatus).toHaveBeenCalledWith('booking-1');

  expect(navigationRef.resetRoot).toHaveBeenCalledWith({
    index: 0,
    routes: [
      {
        name: 'BookingConfirmed',
        params: expect.objectContaining({
          bookingId: 'booking-1',
          paidAmount: 500,
        }),
      },
    ],
  });
  expect(getPendingPayment('user-1')).toBeNull();
});

it('keeps the recovery reference when status cannot be checked', async () => {
  jest
    .mocked(PaymentService.getPaymentStatus)
    .mockRejectedValue(new Error('Offline'));
  await mountNotice();
  await act(async () => {
    await notice.checkStatus();
  });

  expect(navigationRef.resetRoot).not.toHaveBeenCalled();
  expect(getPendingPayment('user-1')?.bookingId).toBe('booking-1');
  expect(notice.pending?.bookingId).toBe('booking-1');
});
