import React from 'react';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useTheme } from 'styled-components/native';
import { Avatar } from '@/components/atoms/Avatar';
import { Button } from '@/components/atoms/Button';
import { CounterButton } from '@/components/atoms/CounterButton';
import { Loader } from '@/components/atoms/Loader';
import { Typography } from '@/components/atoms/Typography';
import { FixedFooter } from '@/components/molecules/FixedFooter';
import { ScreenShell } from '@/components/molecules/ScreenShell';
import { useLocale } from '@/constants/localization';
import { moderateScale } from '@/styles';
import * as S from './EditRideTemplate.styles';
import type { EditRideTemplateProps } from './types.d';

export const EditRideTemplate: React.FC<EditRideTemplateProps> = React.memo(
  ({
    canEditSeats,
    totalSeats,
    minSeats,
    maxSeats,
    bookedSeats,
    onIncrementSeats,
    onDecrementSeats,
    isVendor,
    drivers,
    selectedDriverId,
    isLoadingDrivers,
    onSelectDriver,
    hasChanges,
    isSaving,
    onBack,
    onSave,
  }) => {
    const theme = useTheme();
    const { editRide: t, vendor: tVendor } = useLocale();
    const isSaveDisabled =
      isSaving || !hasChanges || (canEditSeats && totalSeats < minSeats);

    return (
      <S.Root>
        <ScreenShell noPaddingBottom title={t.headerTitle} onBack={onBack}>
          <S.ScrollContent showsVerticalScrollIndicator={false}>
            <S.NoticeBox>
              <Icon
                name="lock-outline"
                size={moderateScale(18)}
                color={theme.colors.on_surface_variant}
              />
              <S.NoticeText
                variant="body"
                size="xs"
                color={theme.colors.on_surface_variant}
              >
                {t.lockedNotice}
              </S.NoticeText>
            </S.NoticeBox>

            {canEditSeats && (
              <S.Card>
                <S.CardHeader>
                  <Typography variant="title" size="sm" weight="bold">
                    {t.seatsTitle}
                  </Typography>
                  <Typography
                    variant="body"
                    size="xs"
                    color={theme.colors.on_surface_variant}
                  >
                    {bookedSeats > 0
                      ? t.bookedSeatsHint.replace(
                          '{{count}}',
                          String(bookedSeats),
                        )
                      : t.seatsSubtitle}
                  </Typography>
                </S.CardHeader>

                <S.CounterRow>
                  <CounterButton
                    type="remove"
                    onPress={onDecrementSeats}
                    disabled={totalSeats <= minSeats}
                  />
                  <S.CounterValue>
                    <S.CounterNumber variant="headline" size="lg" weight="bold">
                      {String(totalSeats)}
                    </S.CounterNumber>
                    <Typography
                      variant="body"
                      size="xs"
                      color={theme.colors.on_surface_variant}
                    >
                      {totalSeats === 1 ? t.seatSingular : t.seatPlural}
                    </Typography>
                  </S.CounterValue>
                  <CounterButton
                    type="add"
                    onPress={onIncrementSeats}
                    disabled={totalSeats >= maxSeats}
                  />
                </S.CounterRow>
              </S.Card>
            )}

            {isVendor && (
              <S.Card>
                <S.CardHeader>
                  <Typography variant="title" size="sm" weight="bold">
                    {t.driverTitle}
                  </Typography>
                  <Typography
                    variant="body"
                    size="xs"
                    color={theme.colors.on_surface_variant}
                  >
                    {t.driverSubtitle}
                  </Typography>
                </S.CardHeader>

                {isLoadingDrivers && drivers.length === 0 ? (
                  <Loader message={tVendor.loadingDrivers} />
                ) : (
                  <S.DriverList>
                    <S.DriverRow
                      $selected={selectedDriverId === null}
                      onPress={() => onSelectDriver(null)}
                    >
                      <Avatar placeholder={tVendor.mePlaceholder} size="sm" />
                      <S.DriverMeta>
                        <Typography variant="title" size="sm" weight="bold">
                          {tVendor.driveMyselfTitle}
                        </Typography>
                        <Typography
                          variant="body"
                          size="xs"
                          color={theme.colors.on_surface_variant}
                        >
                          {tVendor.driveMyselfSubtitle}
                        </Typography>
                      </S.DriverMeta>
                      <Icon
                        name={
                          selectedDriverId === null
                            ? 'radio-button-checked'
                            : 'radio-button-unchecked'
                        }
                        size={moderateScale(20)}
                        color={
                          selectedDriverId === null
                            ? theme.colors.primary
                            : theme.colors.on_surface_variant
                        }
                      />
                    </S.DriverRow>

                    {drivers.map(driver => {
                      const isUnavailable = driver.available === false;
                      const isSelected = selectedDriverId === driver.id;

                      return (
                        <S.DriverRow
                          key={driver.id}
                          $selected={isSelected}
                          $disabled={isUnavailable}
                          disabled={isUnavailable}
                          onPress={() => onSelectDriver(driver)}
                        >
                          <Avatar placeholder={driver.name} size="sm" />
                          <S.DriverMeta>
                            <Typography
                              variant="title"
                              size="sm"
                              weight="bold"
                              numberOfLines={1}
                            >
                              {driver.name}
                            </Typography>
                            <Typography
                              variant="body"
                              size="xs"
                              color={
                                isUnavailable
                                  ? theme.colors.error
                                  : theme.colors.on_surface_variant
                              }
                            >
                              {driver.phoneNumber}
                              {isUnavailable ? tVendor.busyForTime : ''}
                            </Typography>
                          </S.DriverMeta>
                          <Icon
                            name={
                              isSelected
                                ? 'radio-button-checked'
                                : 'radio-button-unchecked'
                            }
                            size={moderateScale(20)}
                            color={
                              isSelected
                                ? theme.colors.primary
                                : theme.colors.on_surface_variant
                            }
                          />
                        </S.DriverRow>
                      );
                    })}
                  </S.DriverList>
                )}
              </S.Card>
            )}
          </S.ScrollContent>

          <FixedFooter>
            <Button
              variant="primary"
              loading={isSaving}
              disabled={isSaveDisabled}
              onPress={onSave}
            >
              {isSaving ? t.saving : t.saveChanges}
            </Button>
          </FixedFooter>
        </ScreenShell>
      </S.Root>
    );
  },
);

EditRideTemplate.displayName = 'EditRideTemplate';
