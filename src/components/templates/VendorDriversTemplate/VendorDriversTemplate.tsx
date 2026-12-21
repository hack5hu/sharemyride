import React from 'react';
import { RefreshControl } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useTheme } from 'styled-components/native';
import { Avatar } from '@/components/atoms/Avatar';
import { Button } from '@/components/atoms/Button';
import { Loader } from '@/components/atoms/Loader';
import { Typography } from '@/components/atoms/Typography';
import { EmptyState } from '@/components/molecules/EmptyState';
import { ScreenShell } from '@/components/molecules/ScreenShell';
import { ConfirmationModal } from '@/components/organisms/ConfirmationModal';
import { useLocale } from '@/constants/localization';
import { moderateScale } from '@/styles';
import * as S from './VendorDriversTemplate.styles';
import type { VendorDriversTemplateProps } from './types.d';

export const VendorDriversTemplate: React.FC<VendorDriversTemplateProps> =
  React.memo(
    ({
      drivers,
      isLoading,
      isSubmitting,
      isDeleting,
      name,
      phoneNumber,
      editingDriver,
      driverToDelete,
      formError,
      onChangeName,
      onChangePhone,
      onSubmit,
      onStartEdit,
      onCancelEdit,
      onDelete,
      onConfirmDelete,
      onCloseDeleteModal,
      onRefresh,
      onBack,
    }) => {
      const theme = useTheme();
      const { vendor: tVendor } = useLocale();

      return (
        <S.Root>
          <ScreenShell title={tVendor.menuTitle} onBack={onBack}>
            <S.ScrollContent
              showsVerticalScrollIndicator={false}
              keyboardShouldPersistTaps="handled"
              refreshControl={
                <RefreshControl
                  refreshing={isLoading && drivers.length > 0}
                  onRefresh={onRefresh}
                  tintColor={theme.colors.primary}
                  colors={[theme.colors.primary]}
                />
              }
            >
              <S.Content>
                <S.FormCard>
                  <Typography variant="title" size="sm" weight="bold">
                    {editingDriver
                      ? tVendor.editDriverTitle
                      : tVendor.addDriverTitle}
                  </Typography>
                  <S.Input
                    placeholder={tVendor.driverNamePlaceholder}
                    placeholderTextColor={theme.colors.on_surface_variant}
                    value={name}
                    onChangeText={onChangeName}
                  />
                  <S.Input
                    placeholder={tVendor.driverPhonePlaceholder}
                    placeholderTextColor={theme.colors.on_surface_variant}
                    value={phoneNumber}
                    onChangeText={onChangePhone}
                    keyboardType="phone-pad"
                    maxLength={10}
                    editable={!editingDriver}
                    selectTextOnFocus={!editingDriver}
                    $disabled={Boolean(editingDriver)}
                  />
                  {!!formError && (
                    <S.ErrorBox>
                      <Typography
                        variant="body"
                        size="xs"
                        color={theme.colors.on_error_container}
                      >
                        {formError}
                      </Typography>
                    </S.ErrorBox>
                  )}
                  <S.FormActions>
                    {!!editingDriver && (
                      <S.ActionCell>
                        <Button
                          variant="outline"
                          onPress={onCancelEdit}
                          disabled={isSubmitting}
                        >
                          {tVendor.cancel}
                        </Button>
                      </S.ActionCell>
                    )}
                    <S.ActionCell>
                      <Button
                        variant="primary"
                        onPress={onSubmit}
                        loading={isSubmitting}
                        disabled={isSubmitting}
                      >
                        {editingDriver
                          ? tVendor.saveChanges
                          : tVendor.addDriverTitle}
                      </Button>
                    </S.ActionCell>
                  </S.FormActions>
                </S.FormCard>

                {isLoading && drivers.length === 0 ? (
                  <Loader message={tVendor.loadingDrivers} />
                ) : drivers.length === 0 ? (
                  <EmptyState
                    icon="badge"
                    title={tVendor.noDriversTitle}
                    description={tVendor.noDriversDesc}
                  />
                ) : (
                  <S.DriverList>
                    <Typography
                      variant="label"
                      size="xs"
                      weight="bold"
                      color={theme.colors.on_surface_variant}
                    >
                      {tVendor.driversCountLabel.replace(
                        '{{count}}',
                        String(drivers.length),
                      )}
                    </Typography>
                    {drivers.map(driver => (
                      <S.DriverRow key={driver.id}>
                        <Avatar placeholder={driver.name} size="sm" />
                        <S.DriverInfo>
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
                            color={theme.colors.on_surface_variant}
                          >
                            {driver.phoneNumber}
                            {driver.upcomingRides
                              ? tVendor.upcomingRidesSuffix.replace(
                                  '{{count}}',
                                  String(driver.upcomingRides),
                                )
                              : ''}
                          </Typography>
                        </S.DriverInfo>
                        <S.IconActions>
                          <S.IconPill onPress={() => onStartEdit(driver)}>
                            <Icon
                              name="edit"
                              size={moderateScale(17)}
                              color={theme.colors.primary}
                            />
                          </S.IconPill>
                          <S.IconPill
                            $danger
                            onPress={() => onDelete(driver)}
                          >
                            <Icon
                              name="delete-outline"
                              size={moderateScale(17)}
                              color={theme.colors.error}
                            />
                          </S.IconPill>
                        </S.IconActions>
                      </S.DriverRow>
                    ))}
                  </S.DriverList>
                )}
              </S.Content>
            </S.ScrollContent>
          </ScreenShell>

          <ConfirmationModal
            isVisible={Boolean(driverToDelete)}
            onClose={onCloseDeleteModal}
            onConfirm={onConfirmDelete}
            title={tVendor.removeModalTitle}
            message={
              driverToDelete
                ? tVendor.removeModalMessage
                    .replace('{{name}}', driverToDelete.name ?? '')
                    .replace('{{phone}}', driverToDelete.phoneNumber ?? '')
                : ''
            }
            confirmLabel={
              isDeleting ? tVendor.removingLabel : tVendor.removeLabel
            }
            cancelLabel={tVendor.cancel}
            type="danger"
          />
        </S.Root>
      );
    },
  );

VendorDriversTemplate.displayName = 'VendorDriversTemplate';
