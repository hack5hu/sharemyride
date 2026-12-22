import React from 'react';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useTheme } from 'styled-components/native';
import { Box } from '@/components/atoms/Box';
import { Loader } from '@/components/atoms/Loader';
import { Typography } from '@/components/atoms/Typography';
import { ScreenShell } from '@/components/molecules/ScreenShell';
import { moderateScale } from '@/styles';
import { ProfileHeroCard } from './components/ProfileHeroCard';
import { RecentReviewsList } from './components/RecentReviewsList';
import { VehicleBentoCard } from './components/VehicleBentoCard';
import { type UserProfileDetailTemplateProps } from './types';
import * as S from './UserProfileDetailTemplate.styles';

export const UserProfileDetailTemplate: React.FC<
  UserProfileDetailTemplateProps
> = React.memo(
  ({
    profile,
    isLoading,
    t,
    handleBack,
    handleReport,
    handleViewRatings,
    handleChat,
    handleCall,
  }) => {
    const theme = useTheme();

    if (isLoading || !profile) {
      return <Loader />;
    }

    const hasReviewerImages =
      profile.reviews.filter(r => Boolean(r.reviewerImage)).length > 0;

    return (
      <S.ScreenRoot>
        <ScreenShell title={t.headerTitle} onBack={handleBack}>
          <S.ScrollContent showsVerticalScrollIndicator={false}>
            <S.ContentPadding>
              {/* Hero Profile Card */}
              <ProfileHeroCard
                profile={profile}
                t={t}
                handleChat={handleChat}
                handleCall={handleCall}
              />

              {/* Travel Preferences */}
              {profile.preferences && profile.preferences.length > 0 && (
                <S.SectionCard>
                  <S.SectionHeaderLabel>
                    {t.preferences || 'Preferences'}
                  </S.SectionHeaderLabel>
                  <S.PreferencesGrid>
                    {profile.preferences.map((pref, index) => (
                      <S.PreferenceTile key={index}>
                        <S.PreferenceIconWrap>
                          <Icon
                            name={pref.icon}
                            size={moderateScale(16)}
                            color={theme.colors.primary}
                          />
                        </S.PreferenceIconWrap>
                        <Box flex={1}>
                          <Typography
                            variant="body"
                            size="xs"
                            weight="semibold"
                            numberOfLines={1}
                          >
                            {pref.label}
                          </Typography>
                        </Box>
                      </S.PreferenceTile>
                    ))}
                  </S.PreferencesGrid>
                </S.SectionCard>
              )}

              {/* Assigned Vehicle */}
              {profile.vehicle && (
                <VehicleBentoCard vehicle={profile.vehicle} t={t} />
              )}

              {/* Ratings Breakdown CTA */}
              {profile.ratingCount > 0 && (
                <S.RatingsBreakdownCard
                  onPress={handleViewRatings}
                  activeOpacity={0.7}
                >
                  <Box flexDirection="row" alignItems="center" gap={10}>
                    {hasReviewerImages && (
                      <Box flexDirection="row">
                        {profile.reviews
                          .filter(r => Boolean(r.reviewerImage))
                          .slice(0, 3)
                          .map((review, index) => (
                            <S.ReviewerAvatar
                              key={index}
                              source={{ uri: review.reviewerImage! }}
                            />
                          ))}
                      </Box>
                    )}
                    <Typography variant="title" size="xs" weight="bold">
                      View breakdown of {profile.ratingCount}{' '}
                      {profile.ratingCount === 1 ? 'rating' : 'ratings'}
                    </Typography>
                  </Box>
                  <Icon
                    name="chevron-right"
                    size={moderateScale(20)}
                    color={theme.colors.on_surface_variant}
                  />
                </S.RatingsBreakdownCard>
              )}

              {/* Recent Reviews */}
              <RecentReviewsList reviews={profile.reviews} t={t} />

              {/* Report User */}
              {Boolean(handleReport) && (
                <S.ReportButton onPress={handleReport} activeOpacity={0.7}>
                  <Icon
                    name="outlined-flag"
                    size={moderateScale(16)}
                    color={theme.colors.error}
                  />
                  <Typography
                    variant="label"
                    size="xs"
                    weight="semibold"
                    color={theme.colors.error}
                  >
                    {t.reportUser.replace('{{name}}', profile.name)}
                  </Typography>
                </S.ReportButton>
              )}
            </S.ContentPadding>
          </S.ScrollContent>
        </ScreenShell>
      </S.ScreenRoot>
    );
  },
);

UserProfileDetailTemplate.displayName = 'UserProfileDetailTemplate';

export default UserProfileDetailTemplate;
