import {
  createStackNavigator,
  type StackNavigationOptions,
  type StackCardStyleInterpolator,
} from '@react-navigation/stack';
import React, { useMemo } from 'react';
import { useTheme } from 'styled-components/native';
import { useInAppUpdate } from '@/hooks/useInAppUpdate';
import { LoginScreen } from '@/screens/Auth/Login';
import { OTPVerificationScreen } from '@/screens/Auth/OTPVerification/OTPVerification.screen';
import { TravelPreferencesScreen } from '@/screens/Profile/TravelPreferences';
import { VehicleListScreen } from '@/screens/Profile/VehicleList';
import { VehicleDetailsScreen } from '@/screens/Profile/VehicleDetails';
import { PaymentHistoryScreen } from '@/screens/Profile/PaymentHistory';
import { ChatListScreen } from '@/screens/Chat/1_ChatList';
import { ChatDetailsScreen } from '@/screens/Chat/2_ChatDetails';
import { SelectLocationScreen } from '@/screens/Chat/3_SelectLocation';
import { MyRidesScreen } from '@/screens/MyRideFlow/1_MyRides';
import { RideDetailsScreen } from '@/screens/MyRideFlow/2_RideDetails';
import { RideCheckInScreen } from '@/screens/MyRideFlow/3_RideCheckIn';
import { VendorDriversScreen } from '@/screens/Profile/VendorDrivers';
import { SelectDriverScreen } from '@/screens/PublishFlow/9.1_SelectDriver';
import { CancelBookingScreen } from '@/screens/MyRideFlow/3_CancelBooking';
import { EditRideScreen } from '@/screens/MyRideFlow/4_EditRide';
import { CancelRideScreen } from '@/screens/CancelRide';
import { LocationSelectionScreen } from '@/screens/PublishFlow/1_LocationSelection';
import { MapPickerScreen } from '@/screens/MapPicker';
import { RouteSelectionScreen } from '@/screens/PublishFlow/2_RouteSelection';
import { MiddleStopsScreen } from '@/screens/PublishFlow/3_MiddleStops';
import { MiddleStopMapScreen } from '@/screens/PublishFlow/3.1_MiddleStopMap';
import { DateSelectionScreen } from '@/screens/PublishFlow/4_DateSelection';
import { TimeSelectionScreen } from '@/screens/PublishFlow/5_TimeSelection';
import { SeatSelectionScreen } from '@/screens/PublishFlow/6_SeatSelection';
import { PriceSelectionScreen } from '@/screens/PublishFlow/7_PriceSelection';
import { RequestTypeScreen } from '@/screens/PublishFlow/8_RequestType';
import { SummaryPublishScreen } from '@/screens/PublishFlow/9_SummaryPublish';
import { PublishSuccessScreen } from '@/screens/PublishFlow/10_PublishSuccess';
import { BookRideInfoScreen } from '@/screens/BookFlow/1_BookRideInfo';
import { LocalRideResultsScreen } from '@/screens/BookFlow/4.1_LocalRideResults';
import { RideInformationScreen } from '@/screens/BookFlow/4_RideInformation';
import { BookingConfirmedScreen } from '@/screens/BookFlow/7_BookingConfirmed';
import { BookingSummaryScreen } from '@/screens/BookFlow/6.1_BookingSummary';
import { SettingsScreen } from '@/screens/Settings';
import { RootStackParamList } from './types.d';
import { useAuthStore } from '@/store/useAuthStore';
import { BookDateSelectionScreen } from '@/screens/BookFlow/2_BookDateSelection/BookDateSelection.screen';
import AvailableRidesScreen from '@/screens/BookFlow/3_AvailableRides';
import RideRouteMapScreen from '@/screens/BookFlow/5_RideRouteMap';
import { BookSeatSelectionScreen } from '@/screens/BookFlow/6_BookSeatSelection';
import { DummyScreen } from '@/screens/Common/Dummy';
import { UserProfileDetailScreen } from '@/screens/Common/UserProfileDetail';
import { UserRatingsScreen } from '@/screens/Common/UserRatings';
import { EditProfileScreen } from '@/screens/Profile/EditProfile';
import { ProfileHubScreen } from '@/screens/Profile/ProfileHub';
import { ProfileSetupScreen } from '@/screens/Profile/ProfileSetup';
import { RatingScreen } from '@/screens/Rating';
import { AboutUsScreen } from '@/screens/Support/AboutUs';
import { HelpAndSupportScreen } from '@/screens/Support/HelpAndSupport';
import { SuggestionsScreen } from '@/screens/Support/Suggestions';
import { TermsAndConditionsScreen } from '@/screens/Support/TermsAndConditions';

const Stack = createStackNavigator<RootStackParamList>();

/** Custom card style interpolator that cross-fades the entering screen over the fully visible previous screen */
const smoothTabInterpolator: StackCardStyleInterpolator = ({
  current: { progress },
}) => {
  return {
    cardStyle: {
      opacity: progress,
    },
  };
};

/** Fade transition options used for bottom-nav tab root screens to ensure organic smoothness */
const TAB_FADE_OPTIONS: StackNavigationOptions = {
  cardStyleInterpolator: smoothTabInterpolator,
  gestureEnabled: false,
  transitionSpec: {
    open: {
      animation: 'timing',
      config: {
        duration: 200,
      },
    },
    close: {
      animation: 'timing',
      config: {
        duration: 200,
      },
    },
  },
};

export const RootNavigator = () => {
  const { isAuthenticated, isProfileCompleted } = useAuthStore();
  const theme = useTheme();

  // Check for Play Store / App Store updates on launch
  useInAppUpdate();

  const screenOptions = useMemo(
    () => ({
      headerShown: false,
      cardStyle: { backgroundColor: theme.colors.background },
    }),
    [theme.colors.background],
  );

  return (
    <Stack.Navigator screenOptions={screenOptions}>
      {!isAuthenticated ? (
        <>
          <Stack.Screen name="Login" component={LoginScreen} />
          <Stack.Screen
            name="OTPVerification"
            component={OTPVerificationScreen as any}
          />
        </>
      ) : !isProfileCompleted ? (
        <Stack.Screen
          name="ProfileSetup"
          component={ProfileSetupScreen}
          options={{
            gestureEnabled: false, // Prevent back swipe on iOS
          }}
        />
      ) : (
        <>
          <Stack.Screen
            name="BookRideInfo"
            component={BookRideInfoScreen}
            options={TAB_FADE_OPTIONS}
          />
          <Stack.Screen
            name="LocalRideResults"
            component={LocalRideResultsScreen}
          />
          <Stack.Screen
            name="AvailableRides"
            component={AvailableRidesScreen}
          />
          <Stack.Screen
            name="RideInformation"
            component={RideInformationScreen}
          />
          <Stack.Screen
            name="RideRouteMap"
            component={RideRouteMapScreen as any}
          />
          <Stack.Screen
            name="BookSeatSelection"
            component={BookSeatSelectionScreen as any}
          />
          <Stack.Screen
            name="BookingSummary"
            component={BookingSummaryScreen}
          />
          <Stack.Screen
            name="BookingConfirmed"
            component={BookingConfirmedScreen}
            options={{ animation: 'none', gestureEnabled: false }}
          />
          <Stack.Screen
            name="ProfileHub"
            component={ProfileHubScreen}
            options={TAB_FADE_OPTIONS}
          />
          <Stack.Screen name="EditProfile" component={EditProfileScreen} />
          <Stack.Screen
            name="TravelPreferences"
            component={TravelPreferencesScreen}
          />
          <Stack.Screen name="VehicleList" component={VehicleListScreen} />
          <Stack.Screen
            name="VehicleDetails"
            component={VehicleDetailsScreen as any}
          />
          <Stack.Screen
            name="PaymentHistory"
            component={PaymentHistoryScreen}
          />
          <Stack.Screen
            name="ChatList"
            component={ChatListScreen}
            options={TAB_FADE_OPTIONS}
          />
          <Stack.Screen
            name="ChatDetails"
            component={ChatDetailsScreen as any}
          />
          <Stack.Screen
            name="SelectLocation"
            component={SelectLocationScreen}
          />
          <Stack.Screen
            name="LocationSelection"
            component={LocationSelectionScreen}
            options={TAB_FADE_OPTIONS}
          />
          <Stack.Screen
            name="BookDateSelection"
            component={BookDateSelectionScreen as any}
          />
          <Stack.Screen name="MapPicker" component={MapPickerScreen as any} />
          <Stack.Screen
            name="RouteSelection"
            component={RouteSelectionScreen as any}
          />
          <Stack.Screen
            name="MiddleStops"
            component={MiddleStopsScreen as any}
          />
          <Stack.Screen
            name="MiddleStopMap"
            component={MiddleStopMapScreen as any}
          />
          <Stack.Screen
            name="DateSelection"
            component={DateSelectionScreen as any}
          />
          <Stack.Screen
            name="TimeSelection"
            component={TimeSelectionScreen as any}
          />
          <Stack.Screen
            name="SeatSelection"
            component={SeatSelectionScreen as any}
          />
          <Stack.Screen
            name="PriceSelection"
            component={PriceSelectionScreen as any}
          />
          <Stack.Screen
            name="MyRides"
            component={MyRidesScreen}
            options={TAB_FADE_OPTIONS}
          />
          <Stack.Screen
            name="RideDetails"
            component={RideDetailsScreen as any}
          />
          <Stack.Screen name="RideCheckIn" component={RideCheckInScreen} />
          <Stack.Screen name="VendorDrivers" component={VendorDriversScreen} />
          <Stack.Screen name="SelectDriver" component={SelectDriverScreen} />
          <Stack.Screen name="CancelBooking" component={CancelBookingScreen} />
          <Stack.Screen name="EditRide" component={EditRideScreen} />
          <Stack.Screen
            name="CancelRide"
            component={CancelRideScreen as any}
            options={{ presentation: 'transparentModal' }}
          />
          <Stack.Screen name="RequestType" component={RequestTypeScreen} />
          <Stack.Screen
            name="SummaryPublish"
            component={SummaryPublishScreen}
          />
          <Stack.Screen
            name="PublishSuccess"
            component={PublishSuccessScreen}
          />
          <Stack.Screen name="Settings" component={SettingsScreen} />
          <Stack.Screen
            name="TermsAndConditions"
            component={TermsAndConditionsScreen}
          />
          <Stack.Screen name="AboutUs" component={AboutUsScreen} />
          <Stack.Screen
            name="HelpAndSupport"
            component={HelpAndSupportScreen}
          />
          <Stack.Screen name="Dummy" component={DummyScreen as any} />
          <Stack.Screen
            name="UserProfileDetail"
            component={UserProfileDetailScreen as any}
          />
          <Stack.Screen
            name="UserRatings"
            component={UserRatingsScreen as any}
          />
          <Stack.Screen name="Rating" component={RatingScreen as any} />
          <Stack.Screen
            name="Suggestions"
            component={SuggestionsScreen as any}
          />
        </>
      )}
    </Stack.Navigator>
  );
};
