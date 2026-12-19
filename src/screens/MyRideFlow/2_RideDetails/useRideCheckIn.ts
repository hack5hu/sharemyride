import Clipboard from '@react-native-clipboard/clipboard';
import { AxiosError } from 'axios';
import { useCallback, useMemo, useState } from 'react';
import { showNotification } from '@/components/organisms/GlobalNotification/GlobalNotification';
import {
  BoardingOtpStatus,
  NotificationType,
  TripCheckInStatus,
} from '@/constants/enums';
import { useLocale } from '@/constants/localization';
import { RideService } from '@/serviceManager/RideService';
import type {
  BoardingOtpPassengerEntry,
  RideCheckInState,
} from '@/types/rideCheckIn';
import { getErrorMessage } from '@/utils/error';

interface RawPassenger {
  bookingId?: string | number;
  passengerId?: string;
  userId?: string;
  name?: string;
  profilePhotoUrl?: string | null;
  photoUrl?: string | null;
  phoneNumber?: string | null;
  phone?: string | null;
  status?: string | null;
  sourceStopName?: string;
  seats?: string[];
  seatNames?: string[];
  seatIds?: Array<string | number>;
  seatCount?: number;
  checkedIn?: boolean;
  boardedAt?: string | null;
  boardedBy?: BoardingOtpPassengerEntry['boardedBy'];
  tripStatus?: TripCheckInStatus | null;
}

interface RawMyBooking {
  bookingId?: string | number;
  canCheckIn?: boolean;
  checkedIn?: boolean;
  boardedAt?: string | null;
  tripStatus?: TripCheckInStatus | null;
  message?: string | null;
}

interface RawRideData {
  checkInEnabled?: boolean;
  boardingCode?: string | null;
  checkedInCount?: number;
  passengers?: RawPassenger[];
  myBooking?: RawMyBooking;
  myBookingId?: string | number;
  bookingId?: string | number;
}

interface UseRideCheckInParams {
  rideData: RawRideData | null;
  isDriver: boolean;
  onRefresh: () => Promise<void>;
}

export const useRideCheckIn = ({
  rideData,
  isDriver,
  onRefresh,
}: UseRideCheckInParams): RideCheckInState => {
  const { boardingOtp: tOtp } = useLocale();
  const [isCheckingIn, setIsCheckingIn] = useState(false);
  const [isLockedOut, setIsLockedOut] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [localCheckedIn, setLocalCheckedIn] = useState(false);
  const [localBoardedAt, setLocalBoardedAt] = useState<string | undefined>();

  const checkInEnabled = Boolean(rideData?.checkInEnabled);
  const boardingCode = rideData?.boardingCode ?? null;
  const bookingId =
    rideData?.myBooking?.bookingId !== undefined
      ? String(rideData.myBooking.bookingId)
      : rideData?.myBookingId !== undefined
        ? String(rideData.myBookingId)
        : undefined;

  const passengers = useMemo<BoardingOtpPassengerEntry[]>(() => {
    const rawList = Array.isArray(rideData?.passengers)
      ? rideData.passengers
      : [];

    return rawList.map((p, index) => {
      const seats = Array.isArray(p.seats)
        ? p.seats
        : Array.isArray(p.seatNames)
          ? p.seatNames
          : [];
      const isCheckedIn = Boolean(p.checkedIn);
      const id = String(p.bookingId ?? p.passengerId ?? p.userId ?? index);

      return {
        bookingId: id,
        userId: String(p.passengerId ?? p.userId ?? id),
        name: p.name || 'Passenger',
        avatar: p.profilePhotoUrl ?? p.photoUrl ?? undefined,
        phone: p.phoneNumber ?? p.phone ?? undefined,
        bookingStatus: p.status ?? undefined,
        pickupLocation: p.sourceStopName || '',
        seatCount: seats.length || p.seatCount || p.seatIds?.length || 1,
        seats,
        checkedIn: isCheckedIn,
        boardedBy: p.boardedBy ?? null,
        tripStatus: p.tripStatus ?? null,
        status: isCheckedIn
          ? BoardingOtpStatus.VERIFIED
          : p.tripStatus === TripCheckInStatus.NO_SHOW
            ? BoardingOtpStatus.INVALID
            : BoardingOtpStatus.PENDING,
        verifiedAt: p.boardedAt ?? undefined,
      };
    });
  }, [rideData?.passengers]);

  const checkedInCount =
    rideData?.checkedInCount ?? passengers.filter(p => p.checkedIn).length;

  const onCopyCode = useCallback(
    (code: string) => {
      Clipboard.setString(code);
      showNotification(
        NotificationType.SUCCESS,
        tOtp.otpCopiedTitle,
        tOtp.otpCopiedMessage.replace('{{otp}}', code),
      );
    },
    [tOtp.otpCopiedMessage, tOtp.otpCopiedTitle],
  );

  const onClearError = useCallback(() => {
    setErrorMessage(null);
  }, []);

  const onSubmitCode = useCallback(
    async (code: string) => {
      if (!bookingId || code.length !== 3 || isCheckingIn) return;
      setIsCheckingIn(true);
      setErrorMessage(null);
      try {
        const res = await RideService.checkInBooking(bookingId, String(code));
        if (res.checkedIn) {
          setLocalCheckedIn(true);
          setLocalBoardedAt(res.boardedAt ?? new Date().toISOString());
          showNotification(
            NotificationType.SUCCESS,
            tOtp.verifiedTitle,
            res.message || tOtp.verifiedSubtitle,
          );
          await onRefresh();
        }
      } catch (error) {
        const status =
          error instanceof AxiosError ? error.response?.status : undefined;
        const msg =
          (error instanceof AxiosError
            ? (error.response?.data as { message?: string } | undefined)?.message
            : undefined) || getErrorMessage(error, tOtp.invalidOtpError);
        setErrorMessage(msg);
        if (status === 429) {
          setIsLockedOut(true);
        }
      } finally {
        setIsCheckingIn(false);
      }
    },
    [
      bookingId,
      isCheckingIn,
      onRefresh,
      tOtp.invalidOtpError,
      tOtp.verifiedSubtitle,
      tOtp.verifiedTitle,
    ],
  );

  return {
    checkInEnabled,
    isDriver,
    boardingCode,
    checkedInCount,
    totalPassengers: passengers.length,
    passengers,
    bookingId,
    canCheckIn: Boolean(rideData?.myBooking?.canCheckIn),
    checkedIn: localCheckedIn || Boolean(rideData?.myBooking?.checkedIn),
    boardedAt: localBoardedAt ?? rideData?.myBooking?.boardedAt ?? undefined,
    isLockedOut,
    isCheckingIn,
    errorMessage,
    hintMessage: rideData?.myBooking?.message ?? null,
    onCopyCode,
    onSubmitCode,
    onClearError,
  };
};
