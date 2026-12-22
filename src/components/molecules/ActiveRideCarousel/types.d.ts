import { type UpcomingCheckInRide } from '@/screens/BookFlow/1_BookRideInfo/useUpcomingCheckInRide';

export interface ActiveRideCarouselProps {
  rides: UpcomingCheckInRide[];
  onPressRide: (rideId: string) => void;
}
