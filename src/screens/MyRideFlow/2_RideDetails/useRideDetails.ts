import { useRoute, useFocusEffect } from '@react-navigation/native';
import { useCallback, useEffect, useState, useMemo } from 'react';
import { Clipboard, Linking } from 'react-native';
import { showNotification } from '@/components/organisms/GlobalNotification/GlobalNotification';
import { FeatureToggle, isFeatureEnabled } from '@/config';
import { NotificationType, TicketCategory } from '@/constants/enums';
import { useAppNavigation } from '@/hooks/useAppNavigation';
import { useTranslation } from '@/hooks/useTranslation';
import { navigate } from '@/navigation/navigationService';
import { AnalyticsService, AnalyticsEvent } from '@/serviceManager/AnalyticsService';
import { RideService } from '@/serviceManager/RideService';
import { useAuthStore } from '@/store/useAuthStore';
import { useBookRideStore } from '@/store/useBookRideStore';
import { useMyRidesStore } from '@/store/useMyRidesStore';
import { getErrorMessage } from '@/utils/error';
import { generateAndShareInvoicePdf } from '@/utils/invoicePdf';
import { Logger } from '@/utils/logger';
import { storage } from '@/utils/storage';
import { type RideDetailsScreenProps } from './types';
import { useRideCheckIn } from './useRideCheckIn';

export const useRideDetails = () => {
  const navigation = useAppNavigation();
  const route = useRoute<RideDetailsScreenProps['route']>();
  const { rideId, sourceStopId, destinationStopId } = route.params;
  const { t } = useTranslation();
  const { user } = useAuthStore();

  const [isLoading, setIsLoading] = useState(true);
  const [rideData, setRideData] = useState<any>(null);

  const fetchDetails = useCallback(async () => {
    setIsLoading(true);
    try {
      const data = await RideService.getMyRideDetail(
        rideId,
        sourceStopId,
        destinationStopId,
      );

      // Merge route parameters if fields are missing in raw response
      if (data) {
        if (!data.status && route.params.status) {
          data.status = route.params.status;
        }
        if (!data.cancellationReason && route.params.cancellationReason) {
          data.cancellationReason = route.params.cancellationReason;
        }
      }

      setRideData(data);
    } catch (error) {
      Logger.error('Fetching ride details failed:', error);
      showNotification(
        NotificationType.ERROR,
        t('notification.defaultErrorTitle'),
        getErrorMessage(error, t('notification.defaultErrorMessage')),
      );
    } finally {
      setIsLoading(false);
    }
  }, [
    rideId,
    sourceStopId,
    destinationStopId,
    route.params,
    t,
  ]);

  useFocusEffect(
    useCallback(() => {
      fetchDetails();
    }, [fetchDetails])
  );

  const handleBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const handleBook = useCallback(() => {
    // Placeholder for future booking logic if needed
  }, []);

  const isDriver = useMemo(() => {
    return rideData?.role === 'DRIVER';
  }, [rideData]);

  const [isCancelModalVisible, setIsCancelModalVisible] = useState(false);
  const [cancelTarget, setCancelTarget] = useState<{
    type: 'RIDE' | 'BOOKING';
    id: string | number;
    isSelf?: boolean;
  } | null>(null);
  const [isCancelling, setIsCancelling] = useState(false);

  const [isReportModalVisible, setIsReportModalVisible] = useState(false);

  const handleReportRide = useCallback(() => {
    setIsReportModalVisible(true);
  }, []);

  const handleReportSubmit = useCallback(
    async (data: {
      categoryId: string;
      reason?: string;
      description: string;
    }) => {
      setIsReportModalVisible(false);
      try {
        await RideService.reportRide({
          rideId,
          reason: data.reason || data.categoryId.toUpperCase(),
          description: data.description,
        });
        showNotification(
          NotificationType.SUCCESS,
          t('rideDetails.reportSuccessTitle') || 'Report Submitted',
          t('rideDetails.reportSuccessMessage') ||
            'Thank you for reporting this ride.',
        );
      } catch (error: any) {
        console.error('Ride report error:', error);
        showNotification(
          NotificationType.ERROR,
          'Submission Failed',
          getErrorMessage(error, 'Failed to report ride. Please try again.'),
        );
      }
    },
    [rideId, t],
  );

  const cancellationReasons = useMemo(
    () => [
      { id: 'change_plans', label: t('cancelRide.reasonPlansChanged') },
      { id: 'found_alternative', label: t('cancelRide.reasonAlternative') },
      {
        id: 'uncomfortable_pickup',
        label: t('cancelRide.reasonUncomfortable'),
      },
      { id: 'not_available', label: t('cancelRide.reasonNotAvailable') },
      { id: 'other', label: t('cancelRide.reasonOther') },
    ],
    [t],
  );

  const handleOpenCancelModal = useCallback(
    (
      type: 'RIDE' | 'BOOKING',
      id: string | number,
      isSelf: boolean = false,
    ) => {
      setCancelTarget({ type, id, isSelf });
      setIsCancelModalVisible(true);
    },
    [],
  );

  const handleConfirmCancel = useCallback(
    async ({
      categoryId,
      description,
    }: {
      categoryId: string;
      description: string;
    }) => {
      if (!cancelTarget) return;

      const reason = description ? `${categoryId}: ${description}` : categoryId;

      const bookingId =
        cancelTarget.id || rideData?.myBooking?.bookingId || rideId;
      setIsCancelling(true);
      try {
        let successMessage = t('cancelRide.successMessage');

        if (cancelTarget.type === 'RIDE') {
          const res = await RideService.cancelRide(bookingId, reason);
          const feeTotal = Number(res?.driverCancellationFeeTotal ?? 0);
          if (feeTotal > 0) {
            const feeRupees = (feeTotal / 100).toFixed(0);
            successMessage = `${t('cancelRide.successMessage')} Driver cancellation fee: ₹${feeRupees}.`;
          }
          AnalyticsService.logEvent(AnalyticsEvent.RIDE_CANCELLED, {
            type: 'ride',
            id: bookingId,
            reason: categoryId,
          });
          const { removeRide } = useMyRidesStore.getState();
          removeRide(1, rideId);
          navigation.goBack();
        } else {
          const res = await RideService.cancelBooking(bookingId, reason);
          const feeMessage = res?.driverCancellationFee?.message;
          if (typeof feeMessage === 'string' && feeMessage.trim()) {
            successMessage = feeMessage;
          }
          AnalyticsService.logEvent(AnalyticsEvent.RIDE_CANCELLED, {
            type: 'booking',
            id: bookingId,
            reason: categoryId,
          });
          if (cancelTarget.isSelf) {
            const { removeRide } = useMyRidesStore.getState();
            removeRide(1, bookingId);
            navigation.goBack();
          } else {
            fetchDetails();
          }
        }
        setIsCancelModalVisible(false);
        showNotification(
          NotificationType.SUCCESS,
          t('common.success'),
          successMessage,
        );
      } catch (error) {
        showNotification(
          NotificationType.ERROR,
          t('common.error'),
          getErrorMessage(error, t('cancelRide.errorMessage')),
        );
      } finally {
        setIsCancelling(false);
      }
    },
    [cancelTarget, rideData, fetchDetails, navigation, rideId, t],
  );

  const handleCancelRide = useCallback(() => {
    handleOpenCancelModal('RIDE', rideId, true);
  }, [rideId, handleOpenCancelModal]);

  const handleCancelPassenger = useCallback(
    (bookingId: string) => {
      handleOpenCancelModal('BOOKING', bookingId, false);
    },
    [handleOpenCancelModal],
  );

  const handleCancelOwnBooking = useCallback(() => {
    const bookingId = rideData?.myBooking?.bookingId || 0;
    const paidAmount = Number(
      rideData?.myBooking?.price ?? rideData?.price ?? 0,
    );
    const departureTimeIso =
      rideData?.stops?.[0]?.arrivalTime || rideData?.startTime;

    navigate('CancelBooking', {
      bookingId,
      rideId,
      paidAmount,
      departureTimeIso,
    });
  }, [rideData, rideId]);

  const handleDownloadInvoice = useCallback(async () => {
    const bookingId = String(rideData?.myBooking?.bookingId || rideId);
    const amount = Number(rideData?.myBooking?.price ?? rideData?.price ?? 0);
    const origin = rideData?.stops?.[0]?.stopName || 'Pickup';
    const dest =
      rideData?.stops?.[rideData.stops.length - 1]?.stopName || 'Dropoff';

    try {
      await generateAndShareInvoicePdf({
        bookingId,
        rideId: String(rideId),
        paymentId: rideData?.myBooking?.paymentId,
        orderId: rideData?.myBooking?.orderId,
        amount,
        currency: 'INR',
        status: rideData?.myBooking?.paymentStatus || 'PAID',
        paymentMethod: rideData?.paymentMethod || 'Online (Razorpay)',
        routeLabel: `${origin} → ${dest}`,
        departureLabel: rideData?.stops?.[0]?.arrivalTime,
        driverName: rideData?.driver?.name,
        seatCount: rideData?.myBooking?.seatCount || 1,
        passengerName: user?.name,
        passengerPhone: user?.phoneNumber || user?.phone,
      });
    } catch (error) {
      Logger.error('Share PDF invoice failed:', error);
      showNotification(
        NotificationType.ERROR,
        t('common.error'),
        t('notification.defaultErrorMessage'),
      );
    }
  }, [rideData, rideId, t, user?.name, user?.phone, user?.phoneNumber]);

  const handleRaiseDispute = useCallback(() => {
    const bookingId = String(rideData?.myBooking?.bookingId || rideId);
    const amount = Number(
      rideData?.myBooking?.price ?? rideData?.price ?? 0,
    ).toFixed(0);

    navigate('Suggestions', {
      initialCategory: TicketCategory.PAYMENT_ISSUE,
      initialSummary: t('rideDetails.disputeSummaryPrefix').replace(
        '{bookingId}',
        bookingId,
      ),
      initialDescription: t('rideDetails.disputeDescriptionTemplate')
        .replace('{rideId}', String(rideId))
        .replace('{bookingId}', bookingId)
        .replace('{amount}', amount),
    });
  }, [rideData, rideId, t]);

  const handleDriverProfile = useCallback(
    (overrideDriverId?: string) => {
      const targetId = overrideDriverId || rideData?.driver?.id;
      if (targetId) {
        navigate('UserProfileDetail', {
          userId: String(targetId),
          isDriver: true,
          canChat: true,
          canCall: true,
        });
      }
    },
    [rideData],
  );

  const handlePassengerProfile = useCallback(
    (id: string) => {
      navigate('UserProfileDetail', {
        userId: id,
        isDriver: false,
        canChat: isDriver,
        canCall: isDriver,
      });
    },
    [isDriver],
  );

  const handleChat = useCallback(() => {
    const targetName = isDriver
      ? t('rideDetails.passengers')
      : rideData?.driver?.name || t('rideDetails.driver');
    const startLoc = rideData?.stops?.[0]?.stopName?.split(',')[0] || '';
    const endLoc =
      rideData?.stops?.[rideData?.stops.length - 1]?.stopName?.split(',')[0] ||
      '';
    const startTimeStr = rideData?.startTime
      ? new Date(rideData.startTime).toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
        })
      : '';
    const dateStr = rideData?.startTime
      ? new Date(rideData.startTime).toLocaleDateString()
      : '';

    (navigation.navigate as any)('ChatDetails', {
      userId: isDriver
        ? rideData?.passengers?.[0]?.passengerId
        : rideData?.driver?.id ||
          rideData?.driver?.driverId ||
          rideData?.driver?.userId ||
          rideData?.driverId ||
          rideData?.userId,
      rideId: rideId,
      name: targetName,
      avatarUri: isDriver ? undefined : rideData?.driver?.photoUrl,
      rideInfo: {
        pickup: startLoc,
        dropoff: endLoc,
        date: dateStr,
        time: startTimeStr,
      },
    });
  }, [navigation, rideId, rideData, isDriver, t]);

  const handleCall = useCallback(() => {
    const phone = rideData?.driver?.phoneNumber || rideData?.driver?.phone;
    if (phone) {
      Linking.openURL(`tel:${phone}`).catch(err => {
        Logger.error('Failed to open dialer:', err);
      });
    }
  }, [rideData?.driver?.phoneNumber, rideData?.driver?.phone]);



  const handleRateDriver = useCallback(() => {
    if (rideData) {
      const driverId =
        rideData.driver?.id ||
        rideData.driver?.driverId ||
        rideData.driver?.userId ||
        rideData.driverId ||
        rideData.userId;



      navigation.navigate('Rating', {
        rideId,
        targetUserId: driverId,
        targetUserName: rideData.driver?.name || rideData.name || 'Driver',
        targetUserRole: 'DRIVER',
        targetUserAvatar: rideData.driver?.photoUrl || rideData.driver?.avatar,
      });
    }
  }, [navigation, rideId, rideData]);

  const handleRatePassenger = useCallback(
    (passengerId: string, name: string, avatarUri?: string) => {
      navigation.navigate('Rating', {
        rideId,
        targetUserId: passengerId,
        targetUserName: name,
        targetUserRole: 'PASSENGER',
        targetUserAvatar: avatarUri,
      });
    },
    [navigation, rideId],
  );

  const handleViewRoute = useCallback(
    (index?: number) => {
      const stops = rideData?.stops?.map((s: any) => ({
        id: s.id,
        lat: s.lat,
        lon: s.lon,
        name: s.stopName || s.name,
        sequence: s.sequence,
      }));
      if (!stops || stops.length === 0) return;

      const sourceId = rideData?.myBooking?.sourceStopId || sourceStopId;
      const destId =
        rideData?.myBooking?.destinationStopId || destinationStopId;

      const store = useBookRideStore.getState();
      const userSearchedPickup = store.startLocation
        ? {
            latitude: store.startLocation.latitude,
            longitude: store.startLocation.longitude,
            name:
              store.startLocation.name ||
              store.startLocation.address ||
              'Pickup Point',
          }
        : undefined;
      const userSearchedDropoff = store.destinationLocation
        ? {
            latitude: store.destinationLocation.latitude,
            longitude: store.destinationLocation.longitude,
            name:
              store.destinationLocation.name ||
              store.destinationLocation.address ||
              'Dropoff Point',
          }
        : undefined;

      (navigation.navigate as any)('RideRouteMap', {
        routePath: rideData?.routePath ?? '',
        stops,
        initialStopIndex: index,
        sourceStopId: sourceId,
        destinationStopId: destId,
        userSearchedPickup,
        userSearchedDropoff,
      });
    },
    [navigation, rideData, sourceStopId, destinationStopId],
  );

  const handleCopyAddress = useCallback(
    (address: string) => {
      Clipboard.setString(address);
      showNotification(
        NotificationType.SUCCESS,
        t('common.addressCopied') || 'Address Copied',
        address,
      );
    },
    [t],
  );

  const rideCheckIn = useRideCheckIn({
    rideData,
    isDriver,
    onRefresh: fetchDetails,
  });

  return {
    ride: rideData,
    rideCheckIn,
    isLoading,
    isDriver,
    t: useMemo(
      () => ({
        title: t('rideDetails.headerTitle'),
        timelineTitle: t('rideDetails.timelineTitle'),
        loaderMessage: t('rideDetails.fetchingDetails'),
        today: t('common.today'),
        ridesLabel: t('rideDetails.ridesLabel'),
        bookingTotal: t('rideDetails.bookingTotal'),
        seatsLabel: t('rideDetails.seatsLabel'),
        seatLabel: t('rideDetails.seatLabel'),
        paymentLabel: t('rideDetails.paymentLabel'),
        cashLabel: t('rideDetails.cashLabel'),
        cancelRide: t('rideDetails.cancelRide'),
        selectSeat: t('rideDetails.selectSeat'),
        cancelBooking: t('rideDetails.cancelBooking'),
        passengers: t('rideDetails.passengers'),
        driver: t('rideDetails.driver'),
        openingMap: t('common.openingMap'),
        navigatingTo: t('common.navigatingTo'),
        addressCopied: t('common.addressCopied'),
        success: t('common.success'),
        error: t('common.error'),
        seatsLeft: t('rideDetails.seatsLeft'),
        startsIn: t('myRides.startsIn'),
        mins: t('myRides.mins'),
        journeyComfort: t('rideDetails.journeyComfort'),
        journeyItinerary: t('rideDetails.journeyItinerary'),
        yourFare: t('rideDetails.yourFare'),
        perSeatNote: t('rideDetails.perSeatNote'),
        smokeFree: t('rideDetails.smokeFree'),
        petsWelcome: t('rideDetails.petsWelcome'),
        luggageOk: t('rideDetails.luggageOk'),
        ladiesOnly: t('rideDetails.ladiesOnly'),
        approvalRequired: t('rideDetails.approvalRequired'),
        instantBooking: t('rideDetails.instantBooking'),
        vibes: t('rideDetails.vibes'),
        date: t('rideDetails.date'),
        time: t('rideDetails.time'),
        duration: t('rideDetails.duration'),
        seatsLeftLabel: t('rideDetails.seatsLeftLabel'),
        assignedVehicle: t('rideDetails.assignedVehicle'),
        compactSedan: t('rideDetails.compactSedan'),
        premiumSuv: t('rideDetails.premiumSuv'),
        swiftBike: t('rideDetails.swiftBike'),
        standardVehicle: t('rideDetails.standardVehicle'),
        cancellationReason: t('rideDetails.cancellationReason'),
      }),
      [t],
    ),

    handleBack,
    handleBook,
    handleViewRoute,
    handleCopyAddress,
    handleDriverProfile,
    handlePassengerProfile,
    handleChat,
    handleCall:
      !isDriver && (rideData?.myBooking || rideData?.driver?.phoneNumber)
        ? handleCall
        : undefined,
    handleCancelRide,
    handleCancelPassenger,
    handleCancelOwnBooking,
    isCancelModalVisible,
    setIsCancelModalVisible,
    cancellationReasons,
    handleConfirmCancel,
    isCancelling,
    cancelTarget,
    isReportModalVisible,
    setIsReportModalVisible,
    handleReportRide,
    handleReportSubmit,
    handleRateDriver,
    handleRatePassenger,
    handleDownloadInvoice,
    handleRaiseDispute,
  };
};
