import LinearGradient from 'react-native-linear-gradient';
import styled from 'styled-components/native';
import { scale, verticalScale, moderateScale, responsiveFont } from '@/styles';

export const ProfileHeroCard = styled.View`
  align-items: center;
  background-color: ${({ theme }) => theme.colors.surface_container_lowest};
  border-radius: ${moderateScale(24)}px;
  padding: ${verticalScale(24)}px ${scale(18)}px ${verticalScale(20)}px;
  elevation: 2;
  shadow-color: ${({ theme }) => theme.colors.shadow};
  shadow-offset: 0px 4px;
  shadow-opacity: 0.05;
  shadow-radius: 14px;
`;

export const AvatarWrapper = styled.View`
  position: relative;
  width: ${moderateScale(96)}px;
  height: ${moderateScale(96)}px;
  align-items: center;
  justify-content: center;
`;

export const AvatarRing = styled(LinearGradient)`
  width: ${moderateScale(96)}px;
  height: ${moderateScale(96)}px;
  border-radius: ${moderateScale(48)}px;
  padding: ${moderateScale(3)}px;
  align-items: center;
  justify-content: center;
`;

export const AvatarInner = styled.View`
  width: 100%;
  height: 100%;
  border-radius: ${moderateScale(45)}px;
  background-color: ${({ theme }) => theme.colors.surface_container_lowest};
  padding: ${moderateScale(3)}px;
  align-items: center;
  justify-content: center;
`;

export const AvatarInitials = styled(LinearGradient)`
  width: 100%;
  height: 100%;
  border-radius: ${moderateScale(42)}px;
  align-items: center;
  justify-content: center;
`;

export const AvatarInitialsText = styled.Text`
  font-family: 'Plus Jakarta Sans';
  font-size: ${responsiveFont(32)}px;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.primary};
`;

export const AvatarPhoto = styled.Image`
  width: 100%;
  height: 100%;
  border-radius: ${moderateScale(42)}px;
`;

export const BadgePin = styled.View`
  position: absolute;
  bottom: ${verticalScale(1)}px;
  right: ${scale(1)}px;
`;

export const HeroName = styled.Text`
  font-family: 'Plus Jakarta Sans';
  font-size: ${responsiveFont(22)}px;
  font-weight: 700;
  letter-spacing: -0.4px;
  color: ${({ theme }) => theme.colors.on_surface};
  margin-top: ${verticalScale(14)}px;
  text-align: center;
`;

export const BioText = styled.Text`
  font-family: 'Plus Jakarta Sans';
  font-size: ${responsiveFont(13)}px;
  line-height: ${responsiveFont(19)}px;
  color: ${({ theme }) => theme.colors.on_surface_variant};
  margin-top: ${verticalScale(6)}px;
  text-align: center;
  padding-horizontal: ${scale(8)}px;
`;

export const StatsStrip = styled.View`
  width: 100%;
  flex-direction: row;
  align-items: center;
  background-color: ${({ theme }) => theme.colors.surface_container_low};
  border-radius: ${moderateScale(16)}px;
  padding-vertical: ${verticalScale(12)}px;
  margin-top: ${verticalScale(18)}px;
`;

export const StatCell = styled.View`
  flex: 1;
  align-items: center;
  justify-content: center;
  gap: ${verticalScale(3)}px;
  padding-horizontal: ${scale(4)}px;
`;

export const StatValueRow = styled.View`
  flex-direction: row;
  align-items: center;
  gap: ${scale(4)}px;
`;

export const StatDivider = styled.View`
  width: 1px;
  height: ${verticalScale(26)}px;
  background-color: ${({ theme }) => theme.colors.outline_variant};
  opacity: 0.45;
`;

export const HeroActionsRow = styled.View`
  width: 100%;
  flex-direction: row;
  align-items: center;
  gap: ${scale(10)}px;
  margin-top: ${verticalScale(14)}px;
`;

export const ActionSlot = styled.View`
  flex: 1;
`;
