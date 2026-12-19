import React from 'react';
import { BookRideInfoTemplate } from '@/components/templates/BookRideInfoTemplate';
import { useBookRideInfo } from './useBookRideInfo';

export const BookRideInfoScreen: React.FC = React.memo(() => {
  const {
    pickup,
    destination,
    travelDate,
    peopleCount,
    radiusKm,
    isSearching,
    isSwapped,
    recentSearches,
    handlePressPickup,
    handlePressDestination,
    handleSwapLocations,
    handleOpenDatePicker,
    incrementPeople,
    decrementPeople,
    handleIncrementRadius,
    handleDecrementRadius,
    handleSetRadius,
    handleSearchRides,
    handleSelectRecentSearch,
    clearRecentSearches,
    t,
    rideType,
    setRideType,
    pendingReview,
    pendingReviewCount,
    handleRateReview,
    handleDismissReview,
    activeRide,
    isBannerDismissed,
    handlePressActiveRide,
  } = useBookRideInfo();

  return (
    <BookRideInfoTemplate
      pickup={pickup}
      destination={destination}
      travelDate={travelDate}
      peopleCount={peopleCount}
      radiusKm={radiusKm}
      isSearching={isSearching}
      isSwapped={isSwapped}
      recentSearches={recentSearches}
      onPressPickup={handlePressPickup}
      onPressDestination={handlePressDestination}
      onSwapLocations={handleSwapLocations}
      onOpenDatePicker={handleOpenDatePicker}
      onIncrementPeople={incrementPeople}
      onDecrementPeople={decrementPeople}
      onIncrementRadius={handleIncrementRadius}
      onDecrementRadius={handleDecrementRadius}
      onSelectRadius={handleSetRadius}
      onSearchRides={handleSearchRides}
      onSelectRecentSearch={handleSelectRecentSearch}
      onClearRecentSearches={clearRecentSearches}
      t={t}
      rideType={rideType}
      onSetRideType={setRideType}
      pendingReview={pendingReview}
      pendingReviewCount={pendingReviewCount}
      onRateReview={handleRateReview}
      onDismissReview={handleDismissReview}
      activeRide={activeRide}
      isBannerDismissed={isBannerDismissed}
      onPressActiveRide={handlePressActiveRide}
    />
  );
});

BookRideInfoScreen.displayName = 'BookRideInfoScreen';
