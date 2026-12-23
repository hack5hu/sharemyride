import React, { useCallback, useEffect, useState } from 'react';
import {
  type NativeScrollEvent,
  type NativeSyntheticEvent,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useTheme } from 'styled-components/native';
import { Typography } from '@/components/atoms/Typography';
import { useLocale } from '@/constants/localization';
import { type Vehicle } from '@/store/useVehicleStore';
import { moderateScale } from '@/styles';
import { VehicleCard } from '../VehicleCard/VehicleCard';
import {
  Container,
  DotsRow,
  Dot,
  HeaderRow,
  HintRow,
  PagerRow,
  StyledTitle,
  StyledScrollView,
} from './VehicleHorizontalList.styles';

export interface VehicleHorizontalListProps {
  vehicles: Vehicle[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  onAddNew: () => void;
  title?: string;
}

export const VehicleHorizontalList: React.FC<VehicleHorizontalListProps> = ({
  vehicles,
  selectedId,
  onSelect,
  onAddNew,
  title = 'Your Vehicles',
}) => {
  const theme = useTheme();
  const { activeRideBanner: t } = useLocale();
  const totalItems = vehicles.length + 1;
  const selectedIndex = vehicles.findIndex(v => v.id === selectedId);
  const [activeIndex, setActiveIndex] = useState(
    selectedIndex >= 0 ? selectedIndex : 0,
  );

  useEffect(() => {
    if (selectedIndex >= 0) {
      setActiveIndex(selectedIndex);
    }
  }, [selectedIndex]);

  const handleScroll = useCallback(
    (event: NativeSyntheticEvent<NativeScrollEvent>) => {
      const { contentOffset, contentSize, layoutMeasurement } =
        event.nativeEvent;
      const maxOffset = contentSize.width - layoutMeasurement.width;
      if (maxOffset <= 0 || totalItems <= 1) return;

      const ratio = Math.max(0, Math.min(1, contentOffset.x / maxOffset));
      const nextIndex = Math.round(ratio * (totalItems - 1));
      setActiveIndex(prev => (prev === nextIndex ? prev : nextIndex));
    },
    [totalItems],
  );

  const hintText = t.slideHint
    .replace('{{current}}', String(Math.min(activeIndex + 1, totalItems)))
    .replace('{{total}}', String(totalItems));

  return (
    <Container>
      <HeaderRow>
        <StyledTitle
          variant="label"
          size="sm"
          weight="bold"
          color={theme.colors.outline}
        >
          {title}
        </StyledTitle>
      </HeaderRow>

      <StyledScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
      >
        {vehicles.map(vehicle => (
          <VehicleCard
            key={vehicle.id}
            company={vehicle.company}
            model={vehicle.model}
            seater={vehicle.seater}
            color={vehicle.color}
            type={vehicle.type}
            plate={vehicle.numberPlate}
            isSelected={selectedId === vehicle.id}
            onPress={() => onSelect(vehicle.id)}
          />
        ))}
        <VehicleCard isAddButton model="" seater="" onPress={onAddNew} />
      </StyledScrollView>

      {totalItems > 1 && (
        <PagerRow>
          <DotsRow>
            {vehicles.map((vehicle, idx) => (
              <Dot key={vehicle.id} $active={idx === activeIndex} />
            ))}
            <Dot key="add-new" $active={activeIndex === vehicles.length} />
          </DotsRow>
          <HintRow>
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
          </HintRow>
        </PagerRow>
      )}
    </Container>
  );
};
