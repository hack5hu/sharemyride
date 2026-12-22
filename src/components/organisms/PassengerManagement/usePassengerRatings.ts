import { useCallback, useMemo } from 'react';
import { storage } from '@/utils/storage';
import { type Passenger } from './types';

export const usePassengerRatings = (rideId?: string) => {
  const storedRatings = storage.getString('rated_users') || '[]';
  const ratedUsers = useMemo(() => {
    try {
      const saved: unknown = JSON.parse(storedRatings);

      return Array.isArray(saved) ? saved.map(String) : [];
    } catch {
      return [];
    }
  }, [storedRatings]);

  return useCallback(
    (passenger: Passenger): boolean => {
      if (passenger.hasRated) return true;
      const id = passenger.passengerId || passenger.id;
      if (!id) return false;

      return ratedUsers.includes(rideId ? `${rideId}_${id}` : id);
    },
    [ratedUsers, rideId],
  );
};
