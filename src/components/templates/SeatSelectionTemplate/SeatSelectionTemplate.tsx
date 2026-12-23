import React from 'react';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useTheme } from 'styled-components/native';
import { Button } from '@/components/atoms/Button';
import { CounterButton } from '@/components/atoms/CounterButton';
import { Typography } from '@/components/atoms/Typography';
import { FixedFooter } from '@/components/molecules/FixedFooter';
import { ScreenShell } from '@/components/molecules/ScreenShell';
import { SeatLegend } from '@/components/molecules/SeatLegend/SeatLegend';
import { VehicleHorizontalList } from '@/components/molecules/VehicleHorizontalList/VehicleHorizontalList';
import {
  CarFloorPlan,
  FIVE_SEATER_ROWS,
  SEVEN_SEATER_ROWS,
} from '@/components/organisms/CarFloorPlan';
import { FeatureToggle } from '@/config/featureToggles';
import { useFeatureToggle } from '@/hooks/useFeatureToggle';
import { moderateScale } from '@/styles';
import * as S from './SeatSelectionTemplate.styles';
import { type SeatSelectionTemplateProps } from './types';

export const SeatSelectionTemplate: React.FC<SeatSelectionTemplateProps> =
  React.memo(
    ({
      selectedSeats,
      vehicleType,
      onSeatPress,
      minSeats = 1,
      maxSeats,
      onIncrementSeat,
      onDecrementSeat,
      vehicles,
      selectedVehicleId,
      onVehicleSelect,
      onAddNewVehicle,
      onBackPress,
      onContinue,
      t,
    }) => {
      const theme = useTheme();
      const isSeatSelectionEnabled = useFeatureToggle(
        FeatureToggle.SEAT_SELECTION,
      );
      const rows = vehicleType === '7' ? SEVEN_SEATER_ROWS : FIVE_SEATER_ROWS;
      const resolvedMaxSeats = maxSeats ?? (vehicleType === '7' ? 6 : 4);
      const seatCount = selectedSeats.size;

      const renderSeatSelection = () => {
        if (!selectedVehicleId) {
          return (
            <S.EmptyStateContainer>
              <S.EmptyStateText
                variant="body"
                size="lg"
                color={theme.colors.on_surface_variant}
              >
                {t.selectVehicleFirst}
              </S.EmptyStateText>
            </S.EmptyStateContainer>
          );
        }

        if (!isSeatSelectionEnabled) {
          return (
            <S.CounterCard>
              <S.SeatIconsRow>
                {Array.from({ length: resolvedMaxSeats }, (_, index) => {
                  const isActive = index < seatCount;

                  return (
                    <S.SeatIconBadge key={index} $active={isActive}>
                      <Icon
                        name="airline-seat-recline-normal"
                        size={moderateScale(22)}
                        color={
                          isActive
                            ? theme.colors.on_primary
                            : theme.colors.on_surface_variant
                        }
                      />
                    </S.SeatIconBadge>
                  );
                })}
              </S.SeatIconsRow>

              <S.CounterRow>
                <CounterButton
                  type="remove"
                  onPress={() => onDecrementSeat?.()}
                  disabled={seatCount <= minSeats}
                />
                <S.CounterValueWrapper>
                  <S.CounterNumber variant="headline" size="lg" weight="bold">
                    {String(seatCount)}
                  </S.CounterNumber>
                  <Typography
                    variant="body"
                    size="md"
                    color={theme.colors.on_surface_variant}
                  >
                    {seatCount === 1 ? t.seatSelected : t.seatsSelected}
                  </Typography>
                </S.CounterValueWrapper>
                <CounterButton
                  type="add"
                  onPress={() => onIncrementSeat?.()}
                  disabled={seatCount >= resolvedMaxSeats}
                />
              </S.CounterRow>
            </S.CounterCard>
          );
        }

        return (
          <>
            <S.LegendWrapper>
              <SeatLegend
                availableLabel={t.legendAvailable}
                selectedLabel={t.legendSelected}
                occupiedLabel={t.legendOccupied}
              />
            </S.LegendWrapper>

            <S.FloorPlanWrapper>
              <CarFloorPlan
                rows={rows}
                selectedSeats={selectedSeats}
                onSeatPress={onSeatPress}
                driverLabel={t.driverLabel}
              />
            </S.FloorPlanWrapper>
          </>
        );
      };

      return (
        <ScreenShell noPaddingBottom title={t.headerTitle} onBack={onBackPress}>
          <S.ContentScroll
            showsVerticalScrollIndicator={false}
          >
            <S.VehicleListWrapper>
              <VehicleHorizontalList
                vehicles={vehicles}
                selectedId={selectedVehicleId}
                onSelect={onVehicleSelect}
                onAddNew={onAddNewVehicle}
                title={t.yourVehicles}
              />
            </S.VehicleListWrapper>

            <S.TitleContainer>
              <Typography variant="title" size="md" weight="bold">
                {t.title}
              </Typography>
              <Typography
                variant="body"
                size="sm"
                color={theme.colors.on_surface_variant}
              >
                {t.subtitle}
              </Typography>
            </S.TitleContainer>

            {renderSeatSelection()}
          </S.ContentScroll>

          <FixedFooter>
            <Button
              onPress={onContinue}
              disabled={selectedSeats.size === 0 || !selectedVehicleId}
              variant="primary"
            >
              {`${selectedSeats.size} ${
                selectedSeats.size === 1 ? t.seatSelected : t.seatsSelected
              }`}
            </Button>
          </FixedFooter>
        </ScreenShell>
      );
    },
  );

SeatSelectionTemplate.displayName = 'SeatSelectionTemplate';
