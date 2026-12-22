import styled from 'styled-components/native';
import { moderateScale, scale, verticalScale, responsiveFont } from '@/styles';

export const Container = styled.View`
  flex: 1;
  background-color: ${({ theme }) => theme.colors.surface};
`;

export const MainContent = styled.ScrollView`
  flex: 1;
`;

export const CenteredContent = styled.View`
  align-items: center;
  padding-horizontal: ${scale(32)}px;
  padding-top: ${verticalScale(32)}px;
  padding-bottom: ${verticalScale(24)}px;
`;

export const BoardingNotice = styled.View`
  width: 100%;
  margin-top: ${verticalScale(24)}px;
`;

export const SuccessIconWrapper = styled.View`
  width: ${moderateScale(100)}px;
  height: ${moderateScale(100)}px;
  border-radius: 50px;
  background-color: ${({ theme }) => theme.colors.primary};
  align-items: center;
  justify-content: center;
  margin-bottom: ${verticalScale(32)}px;
  shadow-color: ${({ theme }) => theme.colors.primary};
  shadow-offset: 0px 10px;
  shadow-opacity: 0.3;
  shadow-radius: 20px;
  elevation: 10;
`;

export const Title = styled.Text`
  font-family: 'Plus Jakarta Sans';
  font-weight: 800;
  font-size: ${responsiveFont(32)}px;
  color: ${({ theme }) => theme.colors.on_surface};
  text-align: center;
  letter-spacing: -1px;
  margin-bottom: ${verticalScale(12)}px;
`;

export const Subtitle = styled.Text`
  font-family: 'Plus Jakarta Sans';
  font-weight: 500;
  font-size: ${responsiveFont(16)}px;
  color: ${({ theme }) => theme.colors.on_surface_variant};
  text-align: center;
  line-height: ${responsiveFont(24)}px;
`;

export const NoticeCard = styled.View`
  background-color: ${({ theme }) => `${theme.colors.warning}15`};
  border-radius: ${moderateScale(16)}px;
  padding: ${moderateScale(16)}px;
  width: 100%;
  margin-top: ${verticalScale(24)}px;
  border-width: 1px;
  border-color: ${({ theme }) => `${theme.colors.warning}50`};
`;

export const NoticeHeader = styled.View`
  flex-direction: row;
  align-items: flex-start;
  gap: ${scale(10)}px;
`;

export const NoticeText = styled.Text`
  font-family: 'Plus Jakarta Sans';
  font-weight: 600;
  font-size: ${responsiveFont(13)}px;
  color: ${({ theme }) => theme.colors.on_surface};
  line-height: ${responsiveFont(19)}px;
  flex: 1;
`;

export const InfoCard = styled.View`
  background-color: ${({ theme }) => theme.colors.surface_container_low};
  border-radius: ${moderateScale(24)}px;
  padding: ${moderateScale(24)}px;
  width: 100%;
  margin-top: ${verticalScale(24)}px;
  border-width: 1px;
  border-color: ${({ theme }) => `${theme.colors.on_surface}08`};
`;

export const InfoHeader = styled.View`
  flex-direction: row;
  align-items: center;
  gap: ${scale(12)}px;
  margin-bottom: ${verticalScale(16)}px;
`;

export const InfoTitle = styled.Text`
  font-family: 'Plus Jakarta Sans';
  font-weight: 800;
  font-size: ${responsiveFont(12)}px;
  color: ${({ theme }) => theme.colors.primary};
  text-transform: uppercase;
  letter-spacing: 1.5px;
`;

export const InfoText = styled.Text`
  font-family: 'Plus Jakarta Sans';
  font-size: ${responsiveFont(14)}px;
  color: ${({ theme }) => theme.colors.on_surface_variant};
  line-height: ${responsiveFont(22)}px;
`;

export const ActionArea = styled.View`
  width: 100%;
  padding-horizontal: ${scale(32)}px;
  padding-bottom: ${verticalScale(8)}px;
  gap: ${verticalScale(12)}px;
`;
