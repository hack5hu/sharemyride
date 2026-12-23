import React from 'react';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useTheme } from 'styled-components/native';
import { Avatar } from '@/components/atoms/Avatar';
import { Button } from '@/components/atoms/Button';
import { Loader } from '@/components/atoms/Loader';
import { Typography } from '@/components/atoms/Typography';
import { EmptyState } from '@/components/molecules/EmptyState';
import { FixedFooter } from '@/components/molecules/FixedFooter';
import { ScreenShell } from '@/components/molecules/ScreenShell';
import { useLocale } from '@/constants/localization';
import { moderateScale } from '@/styles';
import * as S from './SelectDriverTemplate.styles';
import type { SelectDriverTemplateProps } from './types.d';

export const SelectDriverTemplate: React.FC<SelectDriverTemplateProps> =
  React.memo(
    ({
      drivers,
      selectedDriverId,
      searchQuery,
      isLoading,
      confirmLabel,
      onSearchChange,
      onSelectDriver,
      onBack,
      onConfirm,
      onAddDriver,
    }) => {
      const theme = useTheme();
      const { vendor: tVendor } = useLocale();

      return (
        <S.Root>
          <ScreenShell
            noPaddingBottom
            title={tVendor.selectDriverHeader}
            onBack={onBack}
            rightElement={
              onAddDriver ? (
                <S.HeaderAddButton onPress={onAddDriver} activeOpacity={0.7}>
                  <Icon
                    name="person-add"
                    size={moderateScale(16)}
                    color={theme.colors.primary}
                  />
                  <Typography
                    variant="label"
                    size="sm"
                    weight="bold"
                    color={theme.colors.primary}
                  >
                    {tVendor.addDriverTitle}
                  </Typography>
                </S.HeaderAddButton>
              ) : undefined
            }
          >
            <S.SearchWrapper>
              <S.SearchBox>
                <Icon
                  name="search"
                  size={moderateScale(18)}
                  color={theme.colors.on_surface_variant}
                />
                <S.SearchInput
                  placeholder={tVendor.searchPlaceholder}
                  placeholderTextColor={theme.colors.on_surface_variant}
                  value={searchQuery}
                  onChangeText={onSearchChange}
                  autoCorrect={false}
                />
              </S.SearchBox>
            </S.SearchWrapper>

            {isLoading ? (
              <Loader message={tVendor.loadingDrivers} />
            ) : (
              <S.ScrollContent
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"
              >
                <S.List>
                  {!searchQuery.trim() && (
                    <S.OptionCard
                      $selected={selectedDriverId === null}
                      onPress={() => onSelectDriver(null)}
                    >
                      <Avatar placeholder={tVendor.mePlaceholder} size="sm" />
                      <S.OptionMeta>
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
                      </S.OptionMeta>
                      <Icon
                        name={
                          selectedDriverId === null
                            ? 'radio-button-checked'
                            : 'radio-button-unchecked'
                        }
                        size={moderateScale(22)}
                        color={
                          selectedDriverId === null
                            ? theme.colors.primary
                            : theme.colors.on_surface_variant
                        }
                      />
                    </S.OptionCard>
                  )}

                  {drivers.length === 0 ? (
                    <EmptyState
                      icon="person-search"
                      title={tVendor.noMatchingTitle}
                      description={tVendor.noMatchingDesc}
                    />
                  ) : (
                    drivers.map(driver => {
                      const isUnavailable = driver.available === false;
                      const isSelected = selectedDriverId === driver.id;

                      return (
                        <S.OptionCard
                          key={driver.id}
                          $selected={isSelected}
                          $disabled={isUnavailable}
                          disabled={isUnavailable}
                          onPress={() => onSelectDriver(driver)}
                        >
                          <Avatar placeholder={driver.name} size="sm" />
                          <S.OptionMeta>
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
                          </S.OptionMeta>
                          <Icon
                            name={
                              isSelected
                                ? 'radio-button-checked'
                                : 'radio-button-unchecked'
                            }
                            size={moderateScale(22)}
                            color={
                              isSelected
                                ? theme.colors.primary
                                : theme.colors.on_surface_variant
                            }
                          />
                        </S.OptionCard>
                      );
                    })
                  )}
                </S.List>
              </S.ScrollContent>
            )}

            <FixedFooter>
              <Button variant="primary" onPress={onConfirm}>
                {confirmLabel || tVendor.doneLabel}
              </Button>
            </FixedFooter>
          </ScreenShell>
        </S.Root>
      );
    },
  );

SelectDriverTemplate.displayName = 'SelectDriverTemplate';
