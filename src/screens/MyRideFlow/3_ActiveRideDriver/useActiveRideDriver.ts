import { useRoute } from '@react-navigation/native';
import { useCallback, useEffect, useMemo } from 'react';
import type { DriverStop } from '@/components/templates/ActiveRideDriverTemplate';
import { BoardingOtpStatus } from '@/constants/enums';
import { useAppNavigation } from '@/hooks/useAppNavigation';
import { ActiveRideRole } from '@/navigation/types.d';
import {
  buildBoardingOtpPassengers,
  normalizeOtpStatus,
  resolvePassengerBookingId,
} from '@/store/liveRideHelpers';
import { useAuthStore } from '@/store/useAuthStore';
import { useLiveRideStore } from '@/store/useLiveRideStore';
import type { ActiveRideRouteProp, UseActiveRideReturn } from './types.d';
import { useActiveRideActions } from './useActiveRideActions';
import { useActiveRideViewData } from './useActiveRideViewData';

const POLL_INTERVAL_MS = 15000;

export const useActiveRideDriver = (): UseActiveRideReturn => {
  const navigation = useAppNavigation();
  const route = useRoute<ActiveRideRouteProp>();
  const currentUser = useAuthStore(state => state.user);

  const roleParam =
    route.params && 'role' in route.params ? route.params.role : undefined;
  const isPassenger =
    route.name === 'ActiveRidePassenger' ||
    roleParam === ActiveRideRole.PASSENGER;

  const {
    activeRide,
    boardingOtp,
    isOtpLoading,
    isRefreshingOtp,
    isVerifyingOtp,
    otpError,
    fetchLiveStatus,
    fetchBoardingOtp,
  } = useLiveRideStore();

  const rideDetails = activeRide?.rideDetails;
  const rideId = route.params?.rideId || activeRide?.rideId;

  useEffect(() => {
    fetchLiveStatus();
    if (rideId) fetchBoardingOtp(rideId);

    const intervalId = setInterval(() => {
      fetchLiveStatus();
      if (rideId) fetchBoardingOtp(rideId);
    }, POLL_INTERVAL_MS);

    return () => clearInterval(intervalId);
  }, [fetchBoardingOtp, fetchLiveStatus, rideId]);

  const viewData = useActiveRideViewData(activeRide);

  const otpPassengers = useMemo(
    () => buildBoardingOtpPassengers(rideDetails, boardingOtp),
    [rideDetails, boardingOtp],
  );

  const verifiedCount = useMemo(
    () =>
      boardingOtp?.verifiedCount ??
      otpPassengers.filter(p => p.status === BoardingOtpStatus.VERIFIED).length,
    [boardingOtp?.verifiedCount, otpPassengers],
  );

  const totalPassengers = useMemo(
    () => boardingOtp?.totalPassengers ?? otpPassengers.length,
    [boardingOtp?.totalPassengers, otpPassengers.length],
  );

  const resolvedDriverOtp =
    boardingOtp?.otp ?? boardingOtp?.code ?? rideDetails?.boardingOtp;

  const resolvedPassengerOtpStatus = useMemo(
    () =>
      normalizeOtpStatus(
        boardingOtp?.status ?? rideDetails?.boardingOtpStatus,
        boardingOtp?.verified ?? rideDetails?.boardingOtpVerified,
      ),
    [
      boardingOtp?.status,
      boardingOtp?.verified,
      rideDetails?.boardingOtpStatus,
      rideDetails?.boardingOtpVerified,
    ],
  );

  const passengerBookingId = useMemo(
    () =>
      resolvePassengerBookingId(
        rideDetails,
        currentUser?.userId ?? currentUser?.id,
      ),
    [currentUser?.id, currentUser?.userId, rideDetails],
  );

  const actions = useActiveRideActions({ rideId, passengerBookingId });

  return {
    isPassenger,
    handleBack: useCallback(() => navigation.goBack(), [navigation]),
    handleSafetyCenterPress: useCallback(
      () => navigation.navigate('HelpAndSupport'),
      [navigation],
    ),
    boardingOtp: resolvedDriverOtp,
    otpStatus: resolvedPassengerOtpStatus,
    enteredOtp: boardingOtp?.enteredOtp ?? rideDetails?.enteredOtp,
    verifiedAt: boardingOtp?.verifiedAt ?? rideDetails?.verifiedAt,
    attemptsRemaining: boardingOtp?.attemptsRemaining,
    verifiedCount,
    totalPassengers,
    otpPassengers,
    isOtpLoading,
    isRefreshingOtp,
    isVerifyingOtp,
    otpErrorMessage: otpError,
    handleCopyOtp: actions.handleCopyOtp,
    handleRefreshOtp: actions.handleRefreshOtp,
    handleRetryOtp: actions.handleRetryOtp,
    handleVerifyOtp: actions.handleVerifyOtp,
    handleClearOtpError: actions.handleClearOtpError,
    nextStop: viewData.nextStop,
    groupedStops: viewData.groupedStops,
    vehicleInfo: viewData.vehicleInfo,
    handleDriverChatPress: useCallback(
      (stop: DriverStop) => {
        navigation.navigate('ChatDetails', {
          userId: stop.userId,
          name: stop.passengerName,
          avatarUri: stop.passengerAvatar,
          rideId,
        });
      },
      [navigation, rideId],
    ),
    handleDriverCallPress: useCallback(
      (stop: DriverStop) => actions.handleCall(stop.phone),
      [actions],
    ),
    passengerEtaMinutes: activeRide?.etaMinutes || 0,
    passengerDistanceKm: activeRide?.distanceKm || 0,
    driverDetails: viewData.driverDetails,
    passengerTimeline: viewData.passengerTimeline,
    handlePassengerChatPress: useCallback(() => {
      if (!viewData.driverDetails.id) return;
      navigation.navigate('ChatDetails', {
        userId: viewData.driverDetails.id,
        name: viewData.driverDetails.name,
        avatarUri: viewData.driverDetails.avatar,
        rideId,
      });
    }, [navigation, rideId, viewData.driverDetails]),
    handlePassengerCallPress: useCallback(
      () => actions.handleCall(viewData.driverDetails.phone),
      [actions, viewData.driverDetails.phone],
    ),
    nextStopName: viewData.nextStopName,
    nextStopLat: viewData.nextStopLat,
    nextStopLon: viewData.nextStopLon,
    handleCopyLocation: actions.handleCopyLocation,
    handleOpenMap: actions.handleOpenMap,
  };
};
