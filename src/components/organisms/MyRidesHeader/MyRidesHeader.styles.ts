import styled from 'styled-components/native';
import { scale, verticalScale, moderateScale } from '@/styles';

export const Container = styled.View`
  background-color: ${({ theme }) => theme.colors.surface};
  padding-top: ${verticalScale(16)}px;
  z-index: 40;
`;

export const TopSection = styled.View`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  padding-horizontal: ${scale(24)}px;
  margin-bottom: ${verticalScale(16)}px;
`;

export const LeftActions = styled.View`
  flex-direction: row;
  align-items: center;
  gap: ${scale(16)}px;
`;

export const MenuButton = styled.TouchableOpacity`
  padding: ${moderateScale(8)}px;
  border-radius: ${moderateScale(24)}px;
`;

export const TitleText = styled.Text`
  font-family: 'Plus Jakarta Sans';
  font-size: ${moderateScale(24)}px;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.primary};
  letter-spacing: -0.5px;
`;

export const ProfileWrapper = styled.TouchableOpacity`
  width: ${moderateScale(40)}px;
  height: ${moderateScale(40)}px;
  border-radius: ${moderateScale(20)}px;
  border-width: 2px;
  border-color: ${({ theme }) => theme.colors.primary_container};
  overflow: hidden;
`;

export const AvatarImage = styled.Image`
  width: 100%;
  height: 100%;
`;

export const TabNavigation = styled.ScrollView.attrs({
  horizontal: true,
  showsHorizontalScrollIndicator: false,
  contentContainerStyle: {
    paddingHorizontal: scale(24),
    gap: scale(32),
  },
})`
  flex-grow: 0;
  margin-bottom: ${verticalScale(4)}px;
`;

export const TabButton = styled.TouchableOpacity<{ isActive: boolean }>`
  flex-direction: row;
  align-items: center;
  gap: ${scale(6)}px;
  padding-bottom: ${verticalScale(8)}px;
  border-bottom-width: 2px;
  border-bottom-color: ${({ theme, isActive }) =>
    isActive ? theme.colors.primary : 'transparent'};
`;

export const TabBadge = styled.View`
  min-width: ${moderateScale(18)}px;
  height: ${moderateScale(18)}px;
  border-radius: ${moderateScale(9)}px;
  background-color: ${({ theme }) => theme.colors.primary};
  padding-horizontal: ${scale(5)}px;
  align-items: center;
  justify-content: center;
`;

export const TabBadgeText = styled.Text`
  font-family: 'Plus Jakarta Sans';
  font-size: ${moderateScale(10)}px;
  font-weight: 800;
  color: ${({ theme }) => theme.colors.on_primary};
`;

export const ReviewStrip = styled.Pressable`
  flex-direction: row;
  align-items: center;
  gap: ${scale(10)}px;
  margin-horizontal: ${scale(24)}px;
  margin-top: ${verticalScale(-4)}px;
  margin-bottom: ${verticalScale(12)}px;
  padding-horizontal: ${scale(12)}px;
  padding-vertical: ${verticalScale(9)}px;
  border-radius: ${moderateScale(12)}px;
  background-color: ${({ theme }) => `${theme.colors.warning}1E`};
`;

export const ReviewStripTitle = styled.Text`
  flex: 1;
  font-family: 'Plus Jakarta Sans';
  font-size: ${moderateScale(12)}px;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.on_surface};
`;

export const ReviewStripCta = styled.View`
  background-color: ${({ theme }) => theme.colors.primary};
  padding-horizontal: ${scale(10)}px;
  padding-vertical: ${verticalScale(5)}px;
  border-radius: ${moderateScale(999)}px;
`;

export const ReviewStripCtaText = styled.Text`
  font-family: 'Plus Jakarta Sans';
  font-size: ${moderateScale(11)}px;
  font-weight: 800;
  color: ${({ theme }) => theme.colors.on_primary};
`;

export const ReviewStripDismiss = styled.Pressable`
  padding: ${moderateScale(4)}px;
  border-radius: ${moderateScale(999)}px;
`;

export const TabLabel = styled.Text<{ isActive: boolean }>`
  font-family: 'Plus Jakarta Sans';
  font-size: ${moderateScale(14)}px;
  font-weight: ${({ isActive }) => (isActive ? '800' : '500')};
  color: ${({ theme, isActive }) =>
    isActive ? theme.colors.primary : theme.colors.on_surface_variant + '99'};
`;
