import React, { useCallback, useState } from 'react';
import {
  type NativeScrollEvent,
  type NativeSyntheticEvent,
  useWindowDimensions,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import styled, { useTheme } from 'styled-components/native';
import { Typography } from '@/components/atoms/Typography';
import { ActiveRideBanner } from '@/components/molecules/ActiveRideBanner';
import { useLocale } from '@/constants/localization';
import { moderateScale } from '@/styles';
import * as S from './ActiveRideCarousel.styles';
import { type ActiveRideCarouselProps } from './types';

const HorizontalPager = styled.ScrollView`
  width: 100%;
`;

export const ActiveRideCarousel: React.FC<ActiveRideCarouselProps> = React.memo(
  ({ rides, onPressRide }) => {
    const { width } = useWindowDimensions();
    const theme = useTheme();
    const { activeRideBanner: t } = useLocale();
    const [activeIndex, setActiveIndex] = useState(0);

    const handleMomentumScrollEnd = useCallback(
      (event: NativeSyntheticEvent<NativeScrollEvent>) => {
        if (width <= 0) return;
        const offsetX = event.nativeEvent.contentOffset.x;
        const nextIndex = Math.round(offsetX / width);
        const clamped = Math.max(0, Math.min(rides.length - 1, nextIndex));
        setActiveIndex(clamped);
      },
      [rides.length, width],
    );

    if (rides.length === 0) return null;

    if (rides.length === 1) {
      const ride = rides[0];

      return (
        <ActiveRideBanner
          title={ride.routeLabel}
          role={ride.role}
          onPress={() => onPressRide(ride.rideId)}
        />
      );
    }

    const hintText = t.slideHint
      .replace('{{current}}', String(Math.min(activeIndex + 1, rides.length)))
      .replace('{{total}}', String(rides.length));

    return (
      <S.Container>
        <HorizontalPager
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          decelerationRate="fast"
          onMomentumScrollEnd={handleMomentumScrollEnd}
        >
          {rides.map(ride => (
            <S.Slide key={ride.rideId} $width={width}>
              <ActiveRideBanner
                title={ride.routeLabel}
                role={ride.role}
                onPress={() => onPressRide(ride.rideId)}
              />
            </S.Slide>
          ))}
        </HorizontalPager>

        <S.PagerRow>
          <S.DotsRow>
            {rides.map((ride, idx) => (
              <S.Dot key={ride.rideId} $active={idx === activeIndex} />
            ))}
          </S.DotsRow>
          <S.HintRow>
            <Typography
              variant="label"
              size="xs"
              color={theme.colors.on_surface_variant}
            >
              {hintText}
            </Typography>
            <Icon
              name="swipe"
              size={moderateScale(14)}
              color={theme.colors.on_surface_variant}
            />
          </S.HintRow>
        </S.PagerRow>
      </S.Container>
    );
  },
);

ActiveRideCarousel.displayName = 'ActiveRideCarousel';
