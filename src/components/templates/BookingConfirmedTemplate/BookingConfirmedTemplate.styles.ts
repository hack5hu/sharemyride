import LinearGradient from 'react-native-linear-gradient';
import styled from 'styled-components/native';
import { moderateScale, responsiveFont, scale, verticalScale } from '@/styles';

export const MainContent = styled.ScrollView`
  flex: 1;
  padding-horizontal: ${scale(20)}px;
`;

export const SuccessArea = styled.View`
  align-items: center;
  margin-top: ${verticalScale(20)}px;
  margin-bottom: ${verticalScale(20)}px;
`;

export const SuccessGlowRing = styled.View`
  width: ${moderateScale(72)}px;
  height: ${moderateScale(72)}px;
  border-radius: ${moderateScale(36)}px;
  background-color: ${({ theme }) => `${theme.colors.primary}14`};
  align-items: center;
  justify-content: center;
  margin-bottom: ${verticalScale(14)}px;
`;

export const SuccessIconContainer = styled(LinearGradient)`
  width: ${moderateScale(54)}px;
  height: ${moderateScale(54)}px;
  border-radius: ${moderateScale(27)}px;
  align-items: center;
  justify-content: center;
`;

export const SuccessTitle = styled.Text`
  font-family: 'Plus Jakarta Sans';
  font-size: ${responsiveFont(26)}px;
  font-weight: 800;
  color: ${({ theme }) => theme.colors.on_surface};
  margin-bottom: ${verticalScale(4)}px;
  text-align: center;
`;

export const SuccessSubtitle = styled.Text`
  font-family: 'Plus Jakarta Sans';
  font-size: ${responsiveFont(14)}px;
  font-weight: 500;
  color: ${({ theme }) => theme.colors.on_surface_variant};
  text-align: center;
`;

export const RideSummaryGrid = styled.View`
  width: 100%;
  gap: ${verticalScale(12)}px;
  margin-top: ${verticalScale(20)}px;
  margin-bottom: ${verticalScale(20)}px;
`;

export const DriverCard = styled.View`
  background-color: ${({ theme }) => theme.colors.surface_container_lowest};
  border-radius: ${moderateScale(16)}px;
  padding: ${moderateScale(14)}px;
  flex-direction: row;
  align-items: center;
  gap: ${scale(12)}px;
`;

export const DriverMeta = styled.View`
  flex: 1;
  gap: ${verticalScale(4)}px;
`;

export const RatingRow = styled.View`
  flex-direction: row;
  align-items: center;
  gap: ${scale(6)}px;
  flex-wrap: wrap;
`;

export const RatingPill = styled.View`
  flex-direction: row;
  align-items: center;
  gap: ${scale(3)}px;
  background-color: ${({ theme }) => `${theme.colors.warning}18`};
  padding-horizontal: ${scale(7)}px;
  padding-vertical: ${verticalScale(3)}px;
  border-radius: ${moderateScale(8)}px;
`;

export const MetaBadge = styled.View`
  background-color: ${({ theme }) => theme.colors.surface_container};
  padding-horizontal: ${scale(7)}px;
  padding-vertical: ${verticalScale(3)}px;
  border-radius: ${moderateScale(8)}px;
`;

export const Row = styled.View`
  flex-direction: row;
  gap: ${scale(12)}px;
`;

export const DetailCard = styled.View`
  flex: 1;
  background-color: ${({ theme }) => theme.colors.surface_container_lowest};
  border-radius: ${moderateScale(16)}px;
  padding: ${moderateScale(14)}px;
`;

export const DetailCardHeader = styled.View`
  gap: ${verticalScale(6)}px;
`;

export const IconBox = styled.View`
  width: ${moderateScale(32)}px;
  height: ${moderateScale(32)}px;
  border-radius: ${moderateScale(10)}px;
  background-color: ${({ theme }) => `${theme.colors.primary}14`};
  align-items: center;
  justify-content: center;
`;

export const ValueWrapper = styled.View`
  margin-top: ${verticalScale(6)}px;
  gap: ${verticalScale(2)}px;
`;

export const PaymentCard = styled.View`
  background-color: ${({ theme }) => theme.colors.surface_container_lowest};
  border-radius: ${moderateScale(16)}px;
  padding: ${moderateScale(14)}px;
  flex-direction: row;
  align-items: flex-start;
  gap: ${scale(12)}px;
`;

export const PaymentMeta = styled.View`
  flex: 1;
  gap: ${verticalScale(3)}px;
`;

export const ActionArea = styled.View`
  background-color: ${({ theme }) => theme.colors.surface};
  padding-horizontal: ${scale(20)}px;
  padding-top: ${verticalScale(12)}px;
  padding-bottom: ${verticalScale(12)}px;
  gap: ${verticalScale(8)}px;
`;
