import React, { useMemo } from 'react';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useTheme } from 'styled-components/native';
import { Button } from '@/components/atoms/Button';
import { Typography } from '@/components/atoms/Typography';
import { VerifiedBadge } from '@/components/atoms/VerifiedBadge';
import { type Translations } from '@/constants/localization/types';
import { type UserProfile } from '@/screens/Common/UserProfileDetail/types.d';
import { moderateScale } from '@/styles';
import * as S from './ProfileHeroCard.styles';

interface ProfileHeroCardProps {
  profile: UserProfile;
  t: Translations['userProfileDetail'];
  handleChat?: () => void;
  handleCall?: () => void;
}

const getInitials = (name: string): string => {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'U';
  if (parts.length === 1) return parts[0].charAt(0).toUpperCase();

  return `${parts[0].charAt(0)}${parts[parts.length - 1].charAt(0)}`.toUpperCase();
};

export const ProfileHeroCard: React.FC<ProfileHeroCardProps> = React.memo(
  ({ profile, t, handleChat, handleCall }) => {
    const theme = useTheme();
    const firstName = useMemo(
      () => profile.name.trim().split(' ')[0] || profile.name,
      [profile.name],
    );
    const hasPhoto = Boolean(
      profile.profileImage &&
        !profile.profileImage.includes('ui-avatars.com'),
    );
    const ratingValue =
      profile.rating > 0 ? profile.rating.toFixed(1) : '5.0';
    const ridesValue =
      profile.ridesCount !== undefined ? profile.ridesCount : profile.ratingCount;
    const ridesLabel = ridesValue === 1 ? 'Ride' : 'Rides';

    return (
      <S.ProfileHeroCard>
        <S.AvatarWrapper>
          <S.AvatarRing
            colors={[theme.colors.primary, theme.colors.primary_container]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <S.AvatarInner>
              {hasPhoto ? (
                <S.AvatarPhoto source={{ uri: profile.profileImage! }} />
              ) : (
                <S.AvatarInitials
                  colors={[
                    theme.colors.primary_fixed,
                    theme.colors.secondary_container,
                  ]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                >
                  <S.AvatarInitialsText>
                    {getInitials(profile.name)}
                  </S.AvatarInitialsText>
                </S.AvatarInitials>
              )}
            </S.AvatarInner>
          </S.AvatarRing>
          {profile.isVerified && (
            <S.BadgePin>
              <VerifiedBadge size={24} />
            </S.BadgePin>
          )}
        </S.AvatarWrapper>

        <S.HeroName>{profile.name}</S.HeroName>

        {Boolean(profile.bio) && (
          <S.BioText numberOfLines={3}>{profile.bio}</S.BioText>
        )}

        <S.StatsStrip>
          <S.StatCell>
            <S.StatValueRow>
              <Icon
                name="star"
                size={moderateScale(15)}
                color={theme.colors.warning}
              />
              <Typography variant="title" size="sm" weight="bold">
                {ratingValue}
              </Typography>
            </S.StatValueRow>
            <Typography
              variant="label"
              size="xxs"
              weight="medium"
              color="on_surface_variant"
            >
              Rating
            </Typography>
          </S.StatCell>

          <S.StatDivider />

          <S.StatCell>
            <Typography variant="title" size="sm" weight="bold">
              {ridesValue}
            </Typography>
            <Typography
              variant="label"
              size="xxs"
              weight="medium"
              color="on_surface_variant"
            >
              {ridesLabel}
            </Typography>
          </S.StatCell>

          {profile.isVerified && (
            <>
              <S.StatDivider />
              <S.StatCell>
                <S.StatValueRow>
                  <Icon
                    name="verified"
                    size={moderateScale(15)}
                    color={theme.colors.primary}
                  />
                  <Typography
                    variant="title"
                    size="xs"
                    weight="bold"
                    color="primary"
                  >
                    Verified
                  </Typography>
                </S.StatValueRow>
                <Typography
                  variant="label"
                  size="xxs"
                  weight="medium"
                  color="on_surface_variant"
                >
                  {t.verifiedMember ? 'Member' : 'Identity'}
                </Typography>
              </S.StatCell>
            </>
          )}
        </S.StatsStrip>

        {(Boolean(handleChat) || Boolean(handleCall)) && (
          <S.HeroActionsRow>
            {Boolean(handleChat) && (
              <S.ActionSlot>
                <Button
                  variant="primary"
                  icon="chat-bubble-outline"
                  iconPosition="left"
                  onPress={handleChat!}
                >
                  {`Chat with ${firstName}`}
                </Button>
              </S.ActionSlot>
            )}

            {Boolean(handleCall) && (
              <S.ActionSlot>
                <Button
                  variant="secondary"
                  icon="phone"
                  iconPosition="left"
                  onPress={handleCall!}
                >
                  Call
                </Button>
              </S.ActionSlot>
            )}
          </S.HeroActionsRow>
        )}
      </S.ProfileHeroCard>
    );
  },
);

ProfileHeroCard.displayName = 'ProfileHeroCard';
