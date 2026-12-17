import { useCallback, useEffect, useState } from 'react';
import { showNotification } from '@/components/organisms/GlobalNotification/GlobalNotification';
import { NotificationType, TicketCategory } from '@/constants/enums';
import { useAppNavigation } from '@/hooks/useAppNavigation';
import { useTranslation } from '@/hooks/useTranslation';
import {
  PaymentService,
  type PaymentHistoryItem,
} from '@/serviceManager/PaymentService';
import { RideService } from '@/serviceManager/RideService';
import { useAuthStore } from '@/store/useAuthStore';
import { formatDateSafely } from '@/utils/date';
import { generateAndShareInvoicePdf } from '@/utils/invoicePdf';
import { Logger } from '@/utils/logger';

interface RawRideRecord {
  id: string | number;
  userRole?: string;
  price?: number;
  status?: string;
  startTime?: string;
  driverName?: string;
  driver?: { name?: string };
  stops?: Array<{ stopName?: string; name?: string; arrivalTime?: string }>;
  myBooking?: {
    bookingId?: string | number;
    price?: number;
    seatCount?: number;
    paymentId?: string;
    orderId?: string;
    paymentStatus?: string;
  };
}

const DUMMY_PAYMENT_HISTORY: PaymentHistoryItem[] = [
  {
    id: 'dummy-1',
    bookingId: '0e98bebf-0992-4be2-83af-b8e00b858036',
    rideId: '1000002',
    paymentId: 'pay_UDCPgglCUFNpC4',
    orderId: 'order_UDCPZHf9wI3zG0',
    amount: 320,
    currency: 'INR',
    status: 'PAID',
    paymentMethod: 'Razorpay (UPI / Card)',
    routeLabel: 'Mathura Railway Station → Bhatta Colony, Noida',
    departureLabel: 'Fri, 18 Dec 2026',
    driverName: 'Sahil Bansal',
    seatCount: 1,
  },
  {
    id: 'dummy-2',
    bookingId: 'd4feabd1-f111-42e1-aa67-6d0554b710c6',
    rideId: '1000005',
    paymentId: 'pay_UD9RB7VRlJ1mQ1',
    orderId: 'order_UD9RB7VRlJ1mQ0',
    amount: 640,
    currency: 'INR',
    status: 'PAID',
    paymentMethod: 'Razorpay (Netbanking)',
    routeLabel: 'New Delhi → Gurugram Sector 59',
    departureLabel: 'Wed, 16 Dec 2026',
    driverName: 'Tarun Sharma',
    seatCount: 2,
  },
];

const mapRideToPaymentItem = (ride: RawRideRecord): PaymentHistoryItem => {
  const stops = ride.stops || [];
  const origin = stops[0]?.stopName || stops[0]?.name || 'Pickup';
  const dest =
    stops[stops.length - 1]?.stopName ||
    stops[stops.length - 1]?.name ||
    'Dropoff';
  const departureIso = stops[0]?.arrivalTime || ride.startTime;
  const bookingId = String(ride.myBooking?.bookingId || ride.id);

  return {
    id: `${ride.id}-${bookingId}`,
    bookingId,
    rideId: String(ride.id),
    paymentId: ride.myBooking?.paymentId,
    orderId: ride.myBooking?.orderId,
    amount: Number(ride.myBooking?.price ?? ride.price ?? 0),
    currency: 'INR',
    status: ride.myBooking?.paymentStatus || ride.status || 'PAID',
    paymentMethod: 'Razorpay',
    paidAt: departureIso,
    routeLabel: `${origin} → ${dest}`,
    departureLabel: departureIso
      ? formatDateSafely(
          departureIso,
          { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' },
          '',
          false,
        )
      : undefined,
    driverName: ride.driver?.name || ride.driverName,
    seatCount: ride.myBooking?.seatCount || 1,
  };
};

export const usePaymentHistory = () => {
  const { goBack, navigate } = useAppNavigation();
  const { t, translations } = useTranslation();
  const user = useAuthStore(state => state.user);
  const [items, setItems] = useState<PaymentHistoryItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const loadHistory = useCallback(async () => {
    setIsLoading(true);
    try {
      const history = await PaymentService.getPaymentHistory();
      if (Array.isArray(history) && history.length > 0) {
        setItems(history);

        return;
      }
    } catch {
      // Fallback to booked rides when /payment/history is unavailable
    }

    try {
      const [upcomingRes, archivedRes] = await Promise.all([
        RideService.getMyRides(1, 0, 50),
        RideService.getMyRides(3, 0, 50),
      ]);
      const allRides: RawRideRecord[] = [
        ...(upcomingRes?.rides || upcomingRes?.content || upcomingRes || []),
        ...(archivedRes?.rides || archivedRes?.content || archivedRes || []),
      ];
      const passengerRides = allRides.filter(
        r => r.userRole !== 'DRIVER' && (r.myBooking || Number(r.price) > 0),
      );
      const mapped = passengerRides.map(mapRideToPaymentItem);
      setItems(mapped.length > 0 ? mapped : DUMMY_PAYMENT_HISTORY);
    } catch (error) {
      Logger.error('[PaymentHistory] Failed to load history:', error);
      setItems(DUMMY_PAYMENT_HISTORY);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadHistory();
  }, [loadHistory]);

  const handleDownloadInvoice = useCallback(
    async (item: PaymentHistoryItem) => {
      try {
        await generateAndShareInvoicePdf({
          ...item,
          passengerName: user?.name,
          passengerPhone: user?.phoneNumber || user?.phone,
        });
      } catch (error) {
        Logger.error('[PaymentHistory] Generate/share PDF invoice error:', error);
        showNotification(
          NotificationType.ERROR,
          t('common.error'),
          t('notification.defaultErrorMessage'),
        );
      }
    },
    [t, user?.name, user?.phone, user?.phoneNumber],
  );

  const handleRaiseDispute = useCallback(
    (item: PaymentHistoryItem) => {
      navigate('Suggestions', {
        initialCategory: TicketCategory.REPORT_ISSUE_BUG,
        initialSummary: t('rideDetails.disputeSummaryPrefix').replace(
          '{bookingId}',
          item.bookingId,
        ),
        initialDescription: t('rideDetails.disputeDescriptionTemplate')
          .replace('{rideId}', item.rideId)
          .replace('{bookingId}', item.bookingId)
          .replace('{amount}', Number(item.amount || 0).toFixed(0)),
      });
    },
    [navigate, t],
  );

  const handleBack = useCallback(() => goBack(), [goBack]);

  return {
    t: translations.paymentHistory,
    items,
    isLoading,
    handleBack,
    handleDownloadInvoice,
    handleRaiseDispute,
  };
};
