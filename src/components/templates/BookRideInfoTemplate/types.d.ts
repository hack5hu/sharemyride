import { RideType } from '@/constants/enums';
import { type BookRideInfoTranslations } from '@/constants/localization/types';
import { type RecentSearch } from '@/store/useBookRideStore';
import { type PendingReviewInfo } from '@/utils/pendingReview';
import { type UpcomingCheckInRide } from '@/screens/BookFlow/1_BookRideInfo/useUpcomingCheckInRide';

export interface BookRideInfoTemplateProps {
  pickup: string | null;
  destination: string | null;
  travelDate: Date | null;
  peopleCount: number;
  radiusKm: number;
  isSearching: boolean;
  isSwapped: boolean;
  recentSearches: RecentSearch[];
  onPressPickup: () => void;
  onPressDestination: () => void;
  onSwapLocations: () => void;
  onOpenDatePicker: () => void;
  onIncrementPeople: () => void;
  onDecrementPeople: () => void;
  onIncrementRadius: () => void;
  onDecrementRadius: () => void;
  onSelectRadius: (radius: number) => void;
  onSearchRides: () => void;
  onSelectRecentSearch: (item: RecentSearch) => void;
  onClearRecentSearches: () => void;
  t: BookRideInfoTranslations;
  rideType: RideType;
  onSetRideType: (type: RideType) => void;
  pendingReview?: PendingReviewInfo | null;
  pendingReviewCount?: number;
  onRateReview?: (review: PendingReviewInfo) => void;
  onDismissReview?: (rideId: string) => void;
  upcomingRides?: UpcomingCheckInRide[];
  onPressUpcomingRide?: (rideId: string) => void;
}

export interface BookingFormProps {
  pickup: string | null;
  destination: string | null;
  travelDate: Date | null;
  peopleCount: number;
  radiusKm: number;
  isSearching: boolean;
  isSwapped: boolean;
  onPressPickup: () => void;
  onPressDestination: () => void;
  onSwapLocations: () => void;
  onOpenDatePicker: () => void;
  onIncrementPeople: () => void;
  onDecrementPeople: () => void;
  onIncrementRadius: () => void;
  onDecrementRadius: () => void;
  onSelectRadius: (radius: number) => void;
  onSearchRides: () => void;
  t: BookRideInfoTranslations;
  rideType: RideType;
  onSetRideType: (type: RideType) => void;
}

