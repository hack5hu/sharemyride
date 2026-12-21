import React, { useCallback } from 'react';
import { useTheme } from 'styled-components/native';
import { RequestTypeTemplate } from '@/components/templates/RequestTypeTemplate';
import { UserType } from '@/constants/enums';
import { useLocale } from '@/constants/localization';
import { useAppNavigation } from '@/hooks/useAppNavigation';
import { useAuthStore } from '@/store/useAuthStore';
import { useRidePublishStore } from '@/store/useRidePublishStore';

export const RequestTypeScreen: React.FC = () => {
  const theme = useTheme();
  const { goBack, navigate } = useAppNavigation();
  const { requestType: t } = useLocale();
  const user = useAuthStore(state => state.user);
  const isVendor =
    String(user?.userType || '').toUpperCase() === UserType.VENDOR;

  const [bookingType, setBookingType] = React.useState<'instant' | 'review'>(
    'instant',
  );

  const { setRequestType } = useRidePublishStore();

  const handleBackPress = useCallback(() => goBack(), [goBack]);
  const handleContinue = useCallback(() => {
    setRequestType(bookingType);
    if (isVendor) {
      navigate('SelectDriver', { nextScreen: 'SummaryPublish' });

      return;
    }
    navigate('SummaryPublish');
  }, [bookingType, isVendor, navigate, setRequestType]);

  return (
    <RequestTypeTemplate
      bookingType={bookingType}
      setBookingType={setBookingType}
      handleBackPress={handleBackPress}
      handleContinue={handleContinue}
      t={t}
      theme={theme}
    />
  );
};
