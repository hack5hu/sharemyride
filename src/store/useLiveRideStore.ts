import { create } from 'zustand';
import { BoardingOtpStatus } from '@/constants/enums';
import { RideService } from '@/serviceManager/RideService';
import { isBoardingRideEligible } from '@/utils/liveRideEligibility';
import { getErrorMessage } from '@/utils/error';
import {
  normalizeOtpStatus,
  parseLiveRidePayload,
} from './liveRideHelpers';
import { useAuthStore } from './useAuthStore';
import type {
  ActiveRideLiveInfo,
  BoardingOtpResponse,
  VerifyBoardingOtpResponse,
} from './liveRideTypes';

export type { ActiveRideLiveInfo } from './liveRideTypes';

interface LiveRideState {
  activeRide: ActiveRideLiveInfo | null;
  boardingOtp: BoardingOtpResponse | null;
  isLoading: boolean;
  isOtpLoading: boolean;
  isRefreshingOtp: boolean;
  isVerifyingOtp: boolean;
  otpError: string | null;
  isBannerDismissed: boolean;
  lastFetchedAt: number | null;
  fetchLiveStatus: () => Promise<boolean>;
  fetchBoardingOtp: (rideId?: string) => Promise<void>;
  refreshBoardingOtp: (rideId?: string) => Promise<boolean>;
  verifyBoardingOtp: (
    bookingId: string,
    otp: string,
  ) => Promise<VerifyBoardingOtpResponse | null>;
  clearOtpError: () => void;
  dismissBanner: () => void;
  resetLiveRide: () => void;
}

let pendingStatus: Promise<boolean> | null = null;

export const useLiveRideStore = create<LiveRideState>()((set, get) => ({
  activeRide: null,
  boardingOtp: null,
  isLoading: false,
  isOtpLoading: false,
  isRefreshingOtp: false,
  isVerifyingOtp: false,
  otpError: null,
  isBannerDismissed: false,
  lastFetchedAt: null,

  clearOtpError: () => set({ otpError: null }),
  dismissBanner: () => set({ isBannerDismissed: true }),

  resetLiveRide: () => {
    set({
      activeRide: null,
      boardingOtp: null,
      isLoading: false,
      isOtpLoading: false,
      isRefreshingOtp: false,
      isVerifyingOtp: false,
      otpError: null,
      isBannerDismissed: false,
      lastFetchedAt: null,
    });
  },

  fetchLiveStatus: () => {
    if (pendingStatus) return pendingStatus;
    set({ isLoading: true });
    pendingStatus = (async () => {
      try {
        const payload = await RideService.getLiveStatus({
          lat: null,
          lng: null,
          liveLocationEnabled: false,
        });
        if (!useAuthStore.getState().isAuthenticated) return false;
        const parsed = parseLiveRidePayload(payload);
        const ride = isBoardingRideEligible(parsed) ? parsed : null;

        set({
          activeRide: ride,
          isBannerDismissed: ride ? get().isBannerDismissed : false,
          lastFetchedAt: Date.now(),
        });

        return true;
      } catch {
        return false;
      } finally {
        set({ isLoading: false });
        pendingStatus = null;
      }
    })();

    return pendingStatus;
  },

  fetchBoardingOtp: async (rideId?: string) => {
    const resolvedRideId = rideId || get().activeRide?.rideId;
    if (!resolvedRideId || !useAuthStore.getState().isAuthenticated) return;

    set({ isOtpLoading: true, otpError: null });
    try {
      const response = await RideService.getBoardingOtpStatus(resolvedRideId);
      if (!useAuthStore.getState().isAuthenticated) return;
      set({ boardingOtp: response });
    } catch (error) {
      if (!useAuthStore.getState().isAuthenticated) return;
      set({ otpError: getErrorMessage(error, '') || null });
    } finally {
      set({ isOtpLoading: false });
    }
  },

  refreshBoardingOtp: async (rideId?: string) => {
    const resolvedRideId = rideId || get().activeRide?.rideId;
    if (!resolvedRideId || get().isRefreshingOtp) return false;

    set({ isRefreshingOtp: true, otpError: null });
    try {
      const response = await RideService.refreshBoardingOtp(resolvedRideId);
      set({ boardingOtp: response });

      return true;
    } catch (error) {
      set({ otpError: getErrorMessage(error, '') || null });

      return false;
    } finally {
      set({ isRefreshingOtp: false });
    }
  },

  verifyBoardingOtp: async (bookingId: string, otp: string) => {
    if (!bookingId || otp.length !== 3 || get().isVerifyingOtp) return null;

    set({ isVerifyingOtp: true, otpError: null });
    try {
      const result = await RideService.verifyBoardingOtp(bookingId, otp);
      const nextStatus = normalizeOtpStatus(result.status, result.verified);

      if (result.verified) {
        const previousOtp = get().boardingOtp;
        set({
          boardingOtp: {
            ...previousOtp,
            status: BoardingOtpStatus.VERIFIED,
            verified: true,
            enteredOtp: result.enteredOtp ?? otp,
            verifiedAt: result.verifiedAt ?? new Date().toISOString(),
          },
          otpError: null,
        });
      } else {
        set({
          boardingOtp: {
            ...get().boardingOtp,
            status: nextStatus,
            verified: false,
            enteredOtp: result.enteredOtp ?? otp,
            attemptsRemaining: result.attemptsRemaining,
            lockedUntil: result.lockedUntil,
          },
          otpError: result.message || null,
        });
      }

      return result;
    } catch (error) {
      set({ otpError: getErrorMessage(error, '') || null });

      return null;
    } finally {
      set({ isVerifyingOtp: false });
    }
  },
}));
