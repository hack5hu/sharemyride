import styled from 'styled-components/native';
import { scale, verticalScale, moderateScale, responsiveFont } from '@/styles';

export const ScreenRoot = styled.View`
  flex: 1;
  background-color: ${({ theme }) => theme.colors.surface};
`;

export const ScrollContent = styled.ScrollView.attrs({
  contentContainerStyle: {
    paddingBottom: verticalScale(48),
  },
})``;

export const ContentPadding = styled.View`
  padding-horizontal: ${scale(16)}px;
  gap: ${verticalScale(14)}px;
  padding-top: ${verticalScale(8)}px;
`;

export const SectionCard = styled.View`
  background-color: ${({ theme }) => theme.colors.surface_container_lowest};
  border-radius: ${moderateScale(20)}px;
  padding: ${moderateScale(16)}px;
  elevation: 2;
  shadow-color: ${({ theme }) => theme.colors.shadow};
  shadow-offset: 0px 2px;
  shadow-opacity: 0.04;
  shadow-radius: 10px;
  gap: ${verticalScale(12)}px;
`;

export const SectionHeaderLabel = styled.Text`
  font-family: 'Plus Jakarta Sans';
  font-size: ${responsiveFont(11)}px;
  font-weight: 700;
  letter-spacing: 1px;
  color: ${({ theme }) => theme.colors.on_surface_variant};
  text-transform: uppercase;
`;

export const PreferencesGrid = styled.View`
  flex-direction: row;
  flex-wrap: wrap;
  gap: ${scale(8)}px;
`;

export const PreferenceTile = styled.View`
  width: 48.5%;
  flex-grow: 1;
  flex-direction: row;
  align-items: center;
  background-color: ${({ theme }) => theme.colors.surface_container_low};
  padding: ${verticalScale(10)}px ${scale(10)}px;
  border-radius: ${moderateScale(14)}px;
  gap: ${scale(9)}px;
`;

export const PreferenceIconWrap = styled.View`
  width: ${moderateScale(30)}px;
  height: ${moderateScale(30)}px;
  border-radius: ${moderateScale(10)}px;
  background-color: ${({ theme }) => theme.colors.primary_fixed};
  align-items: center;
  justify-content: center;
`;

export const RatingsBreakdownCard = styled.TouchableOpacity`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  background-color: ${({ theme }) => theme.colors.surface_container_lowest};
  padding: ${moderateScale(16)}px;
  border-radius: ${moderateScale(18)}px;
  elevation: 2;
  shadow-color: ${({ theme }) => theme.colors.shadow};
  shadow-offset: 0px 2px;
  shadow-opacity: 0.04;
  shadow-radius: 8px;
`;

export const ReviewerAvatar = styled.Image`
  width: ${moderateScale(30)}px;
  height: ${moderateScale(30)}px;
  border-radius: ${moderateScale(15)}px;
  margin-right: ${scale(-8)}px;
`;

export const ReportButton = styled.TouchableOpacity`
  flex-direction: row;
  align-items: center;
  justify-content: center;
  padding-vertical: ${verticalScale(12)}px;
  padding-horizontal: ${scale(16)}px;
  align-self: center;
  gap: ${scale(6)}px;
  margin-top: ${verticalScale(4)}px;
`;
