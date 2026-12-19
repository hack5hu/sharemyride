import Clipboard from '@react-native-clipboard/clipboard';
import { useCallback } from 'react';
import { Linking, Platform } from 'react-native';
import { showNotification } from '@/components/organisms/GlobalNotification/GlobalNotification';
import { NotificationType } from '@/constants/enums';
import { useLocale } from '@/constants/localization';
import { useLiveRideStore } from '@/store/useLiveRideStore';

interface UseActiveRideActionsParams {
  rideId?: string;
  passengerBookingId?: string;
}

export const useActiveRideActions = ({
  rideId,
  passengerBookingId,
}: UseActiveRideActionsParams) => {
  const { boardingOtp: tOtp, common: tCommon } = useLocale();
  const fetchBoardingOtp = useLiveRideStore(state => state.fetchBoardingOtp);
  const refreshBoardingOtp = useLiveRideStore(
    state => state.refreshBoardingOtp,
  );
  const verifyBoardingOtp = useLiveRideStore(state => state.verifyBoardingOtp);
  const clearOtpError = useLiveRideStore(state => state.clearOtpError);

  const handleCall = useCallback(
    (phone?: string) => {
      if (!phone) return;
      const sanitized = phone.replace(/[^0-9+]/g, '');
      const url = `${Platform.OS === 'ios' ? 'telprompt' : 'tel'}:${sanitized}`;
      Linking.canOpenURL(url)
        .then(supported => {
          if (supported) {
            Linking.openURL(url);
          } else {
            showNotification(
              NotificationType.WARNING,
              tCommon.error,
              tOtp.callingUnavailable,
            );
          }
        })
        .catch(() => undefined);
    },
    [tCommon.error, tOtp.callingUnavailable],
  );

  const handleCopyLocation = useCallback(
    (address: string) => {
      if (!address) return;
      Clipboard.setString(address);
      showNotification(
        NotificationType.SUCCESS,
        tCommon.addressCopied,
        address,
      );
    },
    [tCommon.addressCopied],
  );

  const handleCopyOtp = useCallback(
    (otp: string) => {
      Clipboard.setString(otp);
      showNotification(
        NotificationType.SUCCESS,
        tOtp.otpCopiedTitle,
        tOtp.otpCopiedMessage.replace('{{otp}}', otp),
      );
    },
    [tOtp.otpCopiedMessage, tOtp.otpCopiedTitle],
  );

  const handleRefreshOtp = useCallback(() => {
    if (!rideId) return;
    refreshBoardingOtp(rideId).then(ok => {
      if (ok) {
        showNotification(
          NotificationType.SUCCESS,
          tOtp.driverCardTitle,
          tOtp.otpRefreshedMessage,
        );
      }
    });
  }, [rideId, refreshBoardingOtp, tOtp.driverCardTitle, tOtp.otpRefreshedMessage]);

  const handleRetryOtp = useCallback(() => {
    if (!rideId) return;
    fetchBoardingOtp(rideId);
  }, [fetchBoardingOtp, rideId]);

  const handleVerifyOtp = useCallback(
    (otp: string) => {
      if (!passengerBookingId) {
        showNotification(
          NotificationType.ERROR,
          tCommon.error,
          tOtp.bookingNotFound,
        );

        return;
      }
      verifyBoardingOtp(passengerBookingId, otp).then(result => {
        if (result?.verified) {
          showNotification(
            NotificationType.SUCCESS,
            tOtp.verifiedTitle,
            tOtp.verifiedSubtitle,
          );
          if (rideId) {
            fetchBoardingOtp(rideId);
          }
        }
      });
    },
    [
      fetchBoardingOtp,
      passengerBookingId,
      rideId,
      tCommon.error,
      tOtp.bookingNotFound,
      tOtp.verifiedSubtitle,
      tOtp.verifiedTitle,
      verifyBoardingOtp,
    ],
  );

  const handleOpenMap = useCallback(
    (lat?: number, lon?: number, address?: string) => {
      let url = '';
      if (lat && lon) {
        url =
          Platform.select({
            ios: `maps:0,0?q=${encodeURIComponent(address || '')}@${lat},${lon}`,
            android: `geo:0,0?q=${lat},${lon}(${encodeURIComponent(address || '')})`,
          }) || `https://www.google.com/maps/search/?api=1&query=${lat},${lon}`;
      } else if (address) {
        url = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
      }
      if (!url) return;
      Linking.openURL(url).catch(() => {
        showNotification(
          NotificationType.ERROR,
          tCommon.error,
          tOtp.mapOpenError,
        );
      });
    },
    [tCommon.error, tOtp.mapOpenError],
  );

  return {
    handleCall,
    handleCopyLocation,
    handleCopyOtp,
    handleRefreshOtp,
    handleRetryOtp,
    handleVerifyOtp,
    handleClearOtpError: clearOtpError,
    handleOpenMap,
  };
};
