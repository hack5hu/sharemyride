import ReactTestRenderer, {
  act,
  type ReactTestRenderer as Renderer,
} from 'react-test-renderer';
import { ThemeProvider } from 'styled-components/native';
import { Button } from '@/components/atoms/Button';
import { en } from '@/constants/localization/en';
import { LightTheme } from '@/theme/light';
import { BookingConfirmedTemplate } from '../BookingConfirmedTemplate';

jest.mock('react-native-linear-gradient', () => 'LinearGradient');
jest.mock('react-native-vector-icons/MaterialIcons', () => () => null);
jest.mock('@/components/atoms/Avatar', () => ({ Avatar: () => null }));
jest.mock('@/components/atoms/Button', () => ({
  Button: ({ children }: { children: string }) => children,
}));
jest.mock('@/components/molecules/ScreenShell', () => ({
  ScreenShell: ({ children }: { children: React.ReactNode }) => children,
}));
jest.mock('@/hooks/useFeatureToggle', () => ({ useFeatureToggle: () => true }));

const rideData = {
  driver: { avatar: '', name: 'Seven', car: '7-Seater', rating: 4.8 },
  pickupTime: '8:00 AM',
  departureDate: 'Wed, Dec 23',
  seatNumber: '1 seat',
  seatPreference: 'Confirmed',
  paidAmount: 350,
  paymentId: 'payment-123',
};

it('shows boarding, ride and payment details with a working next action', async () => {
  const goToRides = jest.fn();
  let renderer: Renderer;
  await act(async () => {
    renderer = ReactTestRenderer.create(
      <ThemeProvider theme={LightTheme}>
        <BookingConfirmedTemplate
          t={en.bookingConfirmed}
          rideData={rideData}
          handleGoToMyRides={goToRides}
          handleShareDetails={jest.fn()}
        />
      </ThemeProvider>,
    );
  });
  const rendered = JSON.stringify(renderer!.toJSON());
  expect(rendered).toContain(en.bookingConfirmed.boardingNoticeTitle);
  expect(rendered).toContain('Seven');
  expect(rendered).toContain('350.00');
  expect(rendered).toContain('payment-123');
  await act(async () => {
    renderer!.root
      .findAllByType(Button)
      .find(button => button.props.children === en.bookingConfirmed.primaryCTA)
      ?.props.onPress();
  });
  expect(goToRides).toHaveBeenCalledTimes(1);
});

it('omits the payment receipt when no payment was made', async () => {
  let renderer: Renderer;
  await act(async () => {
    renderer = ReactTestRenderer.create(
      <ThemeProvider theme={LightTheme}>
        <BookingConfirmedTemplate
          t={en.bookingConfirmed}
          rideData={{
            ...rideData,
            paidAmount: undefined,
            paymentId: undefined,
          }}
          handleGoToMyRides={jest.fn()}
          handleShareDetails={jest.fn()}
        />
      </ThemeProvider>,
    );
  });
  expect(JSON.stringify(renderer!.toJSON())).not.toContain(
    en.bookingConfirmed.paymentSuccessTitle,
  );
});
