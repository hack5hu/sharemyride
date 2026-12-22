import React from 'react';
import ReactTestRenderer, { act } from 'react-test-renderer';
import App from '../App';

jest.mock('@react-navigation/native', () => ({
  NavigationContainer: ({ children }: { children: React.ReactNode }) =>
    children,
}));

jest.mock('react-native-safe-area-context', () => ({
  SafeAreaProvider: ({ children }: { children: React.ReactNode }) => children,
}));

jest.mock('react-native-gesture-handler', () => ({
  GestureHandlerRootView: ({ children }: { children: React.ReactNode }) =>
    children,
}));

jest.mock('react-native-keyboard-controller', () => ({
  KeyboardProvider: ({ children }: { children: React.ReactNode }) => children,
}));

jest.mock(
  'react-native-stallion',
  () => ({
    withStallion: (component: React.ComponentType) => component,
  }),
  { virtual: true },
);

jest.mock('@/theme', () => ({ LightTheme: {}, DarkTheme: {} }));
jest.mock('@/navigation', () => ({ RootNavigator: () => null }));
jest.mock('@/navigation/navigationService', () => ({
  navigationRef: { current: null },
}));
jest.mock('@/components/organisms/NetworkLoggerModal', () => ({
  NetworkLoggerModal: () => null,
}));
jest.mock('@/components/organisms/GlobalNotification', () => ({
  GlobalNotification: () => null,
}));
jest.mock('@/components/organisms/PaymentRecoveryNotice', () => ({
  PaymentRecoveryNotice: () => null,
}));
jest.mock('@/components/organisms/StallionUpdateModal', () => ({
  StallionUpdateModal: () => null,
}));
jest.mock('@/serviceManager/paymentRecoveryStore', () => ({
  notifyPaymentRecoveryChanged: jest.fn(),
}));
jest.mock('@/serviceManager/AnalyticsService', () => ({
  AnalyticsService: { logScreenView: jest.fn() },
}));
jest.mock('@/serviceManager/NotificationService', () => ({
  NotificationService: { initialize: jest.fn() },
}));
jest.mock('@/serviceManager/ChatService', () => ({
  ChatService: { syncConversations: jest.fn() },
}));
jest.mock('@/specs/NativeSplash', () => ({ __esModule: true, default: {} }));

jest.mock('@/store', () => {
  const state = {
    initialize: async () => undefined,
    isAuthenticated: false,
    isProfileCompleted: false,
    user: null,
  };

  return {
    useAuthStore: (selector: (value: typeof state) => unknown) =>
      selector(state),
  };
});

jest.mock('@/store/useDeviceIdStore', () => ({
  useDeviceIdStore: (
    selector: (state: { initialise: () => void }) => unknown,
  ) => selector({ initialise: jest.fn() }),
}));

jest.mock('@/store/useFeatureToggleStore', () => ({
  useFeatureToggleStore: (
    selector: (state: { fetchToggles: () => void }) => unknown,
  ) => selector({ fetchToggles: jest.fn() }),
}));

jest.mock('@/store/settings', () => ({
  useSettingsStore: (selector: (state: { themeMode: string }) => unknown) =>
    selector({ themeMode: 'light' }),
}));

test('renders correctly', async () => {
  await act(async () => {
    ReactTestRenderer.create(<App />);
  });
});
