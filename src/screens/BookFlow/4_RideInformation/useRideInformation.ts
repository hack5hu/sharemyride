import { useCallback, useState, useEffect } from 'react';
import { Clipboard, Linking, Platform } from 'react-native';
import { showNotification } from '@/components/organisms/GlobalNotification/GlobalNotification';
import { isFeatureEnabled, FeatureToggle } from '@/config';
import { NotificationType } from '@/constants/enums';
import { useLocale } from '@/constants/localization';
import { useAppNavigation } from '@/hooks/useAppNavigation';
import { RideService } from '@/serviceManager/RideService';
import { useBookRideStore } from '@/store/useBookRideStore';
import { getErrorMessage } from '@/utils/error';
import { useRideDataMapper } from './useRideDataMapper';

export const useRideInformation = (
  rideId: string,
  sourceStopId?: number,
  destinationStopId?: number,
) => {
  const { navigate, goBack } = useAppNavigation();
  const { rideInformation: t } = useLocale();
  const locale = useLocale();
  const [rideRaw, setRideRaw] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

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
          locale.rideDetails.reportSuccessTitle || 'Report Submitted',
          locale.rideDetails.reportSuccessMessage ||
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
    [rideId, locale],
  );

  const startLocation = useBookRideStore(state => state.startLocation);
  const destinationLocation = useBookRideStore(
    state => state.destinationLocation,
  );
  const requestedSeatCount = useBookRideStore(state => state.seatCount) || 1;

  useEffect(() => {
    const fetchDetail = async () => {
      try {
        setIsLoading(true);
        const data = await RideService.getRideDetail(
          rideId,
          sourceStopId,
          destinationStopId,
        );
        setRideRaw(data);
      } catch (error: any) {
        console.error('Failed to fetch ride detail:', error);
        showNotification(
          NotificationType.ERROR,
          locale.notification.defaultErrorTitle,
          getErrorMessage(error, locale.notification.defaultErrorMessage),
        );
      } finally {
        setTimeout(() => setIsLoading(false), 300);
      }
    };
    fetchDetail();
  }, [
    rideId,
    sourceStopId,
    destinationStopId,
    locale.notification.defaultErrorMessage,
    locale.notification.defaultErrorTitle,
  ]);

  const ride = useRideDataMapper(
    rideRaw,
    startLocation,
    destinationLocation,
    sourceStopId,
    destinationStopId,
  );

  const handleBack = useCallback(() => {
    goBack();
  }, [goBack]);

  const handleBook = useCallback(() => {
    const seatsList =
      (ride as {
        seats?: Array<{ seatId: number; available: boolean; price: number }>;
      })?.seats || [];
    const availableSeats = seatsList.filter(s => s.available);
    const pickedSeats = availableSeats.slice(0, requestedSeatCount);
    const selectedSeatIds = pickedSeats.map(s => s.seatId);
    const totalPrice =
      pickedSeats.length > 0
        ? pickedSeats.reduce((sum, s) => sum + (s.price || 0), 0)
        : Number((ride as { price?: number })?.price || 0) * requestedSeatCount;

    if (
      isFeatureEnabled(FeatureToggle.SEAT_SELECTION) ||
      !isFeatureEnabled(FeatureToggle.PAYMENT_GATEWAY)
    ) {
      navigate('BookSeatSelection', {
        rideId,
        sourceStopId,
        destinationStopId,
        seats: seatsList,
        passengers: (ride as { passengers?: unknown[] })?.passengers,
        vehicleType: (ride as { vehicle?: { type?: string } })?.vehicle?.type,
        departureDate: (ride as { departureDate?: string })?.departureDate,
        departureTime: (ride as { departureTime?: string })?.departureTime,
      });

      return;
    }

    const timeline = (ride as { timeline?: Array<{ time?: string; location?: string; durationSincePrevious?: string }> })?.timeline || [];
    const firstNode = timeline[0];
    const lastNode = timeline[timeline.length - 1];
    const driverInfo = (ride as { driver?: { name?: string; avatar?: string; rating?: number; isVerified?: boolean } })?.driver;

    navigate('BookingSummary', {
      rideId,
      sourceStopId,
      destinationStopId,
      selectedSeatIds,
      totalPrice,
      vehicleType: (ride as { vehicle?: { type?: string } })?.vehicle?.type,
      departureDate: (ride as { departureDate?: string })?.departureDate,
      departureTime: (ride as { departureTime?: string })?.departureTime,
      durationLabel: lastNode?.durationSincePrevious || undefined,
      pickup: firstNode
        ? {
            time: firstNode.time || '--:--',
            city: (firstNode.location || 'Pickup').split(',')[0].trim(),
            address: firstNode.location || 'Pickup',
          }
        : undefined,
      dropoff: lastNode
        ? {
            time: lastNode.time || '--:--',
            city: (lastNode.location || 'Dropoff').split(',')[0].trim(),
            address: lastNode.location || 'Dropoff',
          }
        : undefined,
      driver: driverInfo
        ? {
            name: driverInfo.name || 'Host',
            avatar: driverInfo.avatar || '',
            rating: Number(driverInfo.rating || 5),
            isVerified: Boolean(driverInfo.isVerified ?? true),
          }
        : undefined,
    });
  }, [navigate, rideId, sourceStopId, destinationStopId, ride, requestedSeatCount]);

  const handleChat = useCallback(() => {
    navigate('ChatDetails', {
      userId: ride?.driver?.id,
      rideId: rideId,
      name: ride?.driver?.name,
      avatarUri: ride?.driver?.avatar,
      rideInfo: {
        pickup: ride?.timeline?.[0]?.location || '',
        dropoff: ride?.timeline?.[ride?.timeline.length - 1]?.location || '',
        date: ride?.departureDate || '',
        time: ride?.departureTime || '',
      },
    });
  }, [navigate, ride, rideId]);

  const handleViewRoute = useCallback(
    (index?: number) => {
      const stops = ride?.rawStops;
      if (!stops || stops.length === 0) return;
      navigate('RideRouteMap', {
        routePath: ride?.routePath ?? '',
        stops,
        initialStopIndex: index,
        sourceStopId,
        destinationStopId,
        userSearchedPickup: startLocation
          ? {
              latitude: startLocation.latitude,
              longitude: startLocation.longitude,
              name:
                startLocation.name || startLocation.address || 'Pickup Point',
            }
          : undefined,
        userSearchedDropoff: destinationLocation
          ? {
              latitude: destinationLocation.latitude,
              longitude: destinationLocation.longitude,
              name:
                destinationLocation.name ||
                destinationLocation.address ||
                'Dropoff Point',
            }
          : undefined,
      });
    },
    [
      navigate,
      ride,
      sourceStopId,
      destinationStopId,
      startLocation,
      destinationLocation,
    ],
  );

  const handleCopyAddress = useCallback((address: string) => {
    Clipboard.setString(address);
  }, []);

  const handleExternalMapOpen = useCallback(
    (lat?: number, lon?: number, label?: string) => {
      if (!lat || !lon) return;
      const url =
        Platform.select({
          ios: `maps:0,0?q=${label || 'Location'}@${lat},${lon}`,
          android: `geo:0,0?q=${lat},${lon}(${label || 'Location'})`,
        }) || `https://www.google.com/maps/search/?api=1&query=${lat},${lon}`;

      Linking.openURL(url).catch(() => {
        showNotification(
          NotificationType.ERROR,
          locale.notification.defaultErrorTitle,
          locale.notification.mapOpenError,
        );
      });
    },
    [locale],
  );

  const handleDriverProfile = useCallback(() => {
    if (ride?.driver?.id) {
      navigate('UserProfileDetail', {
        userId: ride?.driver?.id,
        isDriver: true,
      });
    }
  }, [navigate, ride]);

  const handlePassengerProfile = useCallback(
    (id: string) => {
      navigate('UserProfileDetail', { userId: id, isDriver: false });
    },
    [navigate],
  );

  return {
    t,
    handleBack,
    handleBook,
    handleChat,
    handleDriverProfile,
    handlePassengerProfile,
    handleViewRoute,
    handleCopyAddress,
    handleExternalMapOpen,
    ride,
    isLoading,
    isReportModalVisible,
    setIsReportModalVisible,
    handleReportRide,
    handleReportSubmit,
  };
};
