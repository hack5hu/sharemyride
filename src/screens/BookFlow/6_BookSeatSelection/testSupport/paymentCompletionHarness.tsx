import ReactTestRenderer, { act } from 'react-test-renderer';
import { ThemeProvider } from 'styled-components/native';
import { LightTheme } from '@/theme/light';
import { useRazorpayBooking } from '../useRazorpayBooking';

export const props = {
  rideId: 'ride-42',
  sourceStopId: 1,
  destinationStopId: 2,
  selectedSeats: new Set<string | number>([2]),
  totalPrice: 500,
  departureTime: '10:00 AM',
  departureDate: '18 Dec',
  vehicleType: 'CAR_5_SEATER',
};

export const renderBooking = async (overrides: Partial<typeof props> = {}) => {
  const result: { current: ReturnType<typeof useRazorpayBooking> | null } = {
    current: null,
  };
  const Booking = () => {
    result.current = useRazorpayBooking({ ...props, ...overrides });

    return null;
  };
  await act(async () => {
    ReactTestRenderer.create(
      <ThemeProvider theme={LightTheme}>
        <Booking />
      </ThemeProvider>,
    );
  });

  return () => {
    if (!result.current) throw new Error('Booking hook was not rendered');

    return result.current;
  };
};
