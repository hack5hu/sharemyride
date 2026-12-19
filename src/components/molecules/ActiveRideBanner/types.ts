import { CheckInRole } from '@/constants/enums';

export interface ActiveRideBannerProps {
  title?: string;
  subtitle?: string;
  etaMinutes?: number;
  distanceKm?: number;
  role?: CheckInRole | 'DRIVER' | 'PASSENGER';
  onPress: () => void;
}
