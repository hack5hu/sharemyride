import React, { useCallback, useEffect, useMemo } from 'react';
import { BackHandler } from 'react-native';
import * as Keychain from 'react-native-keychain';
import { Box } from '@/components/atoms/Box';
import { Button } from '@/components/atoms/Button';
import { IconButton } from '@/components/atoms/IconButton';
import { Typography } from '@/components/atoms/Typography';
import { InfoBar } from '@/components/molecules/InfoBar';
import { IdentityProfileCard } from '@/components/organisms/IdentityProfileCard';
import { PreferencesSection } from '@/components/organisms/PreferencesSection';
import { ProfileSetupTemplate } from '@/components/templates/ProfileSetupTemplate';
import { useAuthStore } from '@/store/useAuthStore';
import { verticalScale } from '@/styles';
import { HeroSection } from './ProfileSetup.styles';
import { useProfileSetup } from './useProfileSetup';

export const ProfileSetupScreen: React.FC = () => {
  const { formik, t, handleFieldChange } = useProfileSetup();
  const logout = useAuthStore(state => state.logout);

  const handleLogout = useCallback(async () => {
    await Keychain.resetGenericPassword({ service: 'auth_token' }).catch(
      () => undefined,
    );
    logout();
  }, [logout]);

  useEffect(() => {
    const backAction = () => true;
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction,
    );

    return () => backHandler.remove();
  }, []);

  const hero = useMemo(
    () => (
      <HeroSection>
        <Box
          flexDirection="row"
          justifyContent="space-between"
          alignItems="flex-start"
        >
          <Box flex={1}>
            <Typography variant="headline" size="lg" weight="bold">
              {t('profileSetup.heroTitle')}
            </Typography>
          </Box>
          <IconButton
            icon="logout"
            variant="surface"
            size="md"
            onPress={handleLogout}
          />
        </Box>
        <Typography variant="body" size="md" color="on_surface_variant">
          {t('profileSetup.heroSubtitle')}
        </Typography>
      </HeroSection>
    ),
    [handleLogout, t],
  );

  const identityCard = useMemo(
    () => (
      <IdentityProfileCard
        values={formik.values}
        setFieldValue={handleFieldChange}
        errors={formik.errors}
        touched={formik.touched}
        setFieldTouched={formik.setFieldTouched}
        submitCount={formik.submitCount}
        disabled={formik.isSubmitting}
      />
    ),
    [
      formik.values,
      handleFieldChange,
      formik.errors,
      formik.touched,
      formik.setFieldTouched,
      formik.submitCount,
      formik.isSubmitting,
    ],
  );

  const preferences = useMemo(
    () => (
      <PreferencesSection
        values={formik.values}
        setFieldValue={handleFieldChange}
        disabled={formik.isSubmitting}
      />
    ),
    [formik.values, handleFieldChange, formik.isSubmitting],
  );

  const infoBar = useMemo(
    () =>
      formik.isValid && formik.values.fullName && formik.values.dob ? (
        <InfoBar
          variant="success"
          title={t('profileSetup.almostThere')}
          subtitle={t('profileSetup.identityVerified')}
          style={{ marginTop: verticalScale(8) }}
        />
      ) : null,
    [formik.isValid, formik.values.fullName, formik.values.dob, t],
  );

  const handleSubmitForm = formik.handleSubmit;
  const footer = useMemo(
    () => (
      <Button
        variant="primary"
        onPress={() => handleSubmitForm()}
        loading={formik.isSubmitting}
      >
        {t('profileSetup.completeSetup')}
      </Button>
    ),
    [formik.isSubmitting, handleSubmitForm, t],
  );

  return (
    <ProfileSetupTemplate
      hero={hero}
      identityCard={identityCard}
      preferences={preferences}
      infoBar={infoBar}
      footer={footer}
    />
  );
};
