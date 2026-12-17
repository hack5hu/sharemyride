import styled from 'styled-components/native';
import { moderateScale, scale, verticalScale } from '@/styles';

export const Root = styled.View`
  flex: 1;
  background-color: ${({ theme }) => theme.colors.surface};
`;

export const ScrollContent = styled.ScrollView`
  flex: 1;
`;

export const Content = styled.View`
  padding-horizontal: ${scale(20)}px;
  padding-top: ${verticalScale(16)}px;
  gap: ${verticalScale(16)}px;
`;

export const PolicyCard = styled.View`
  background-color: ${({ theme }) => theme.colors.surface_container_lowest};
  border-radius: ${moderateScale(16)}px;
  padding: ${moderateScale(20)}px;
  gap: ${verticalScale(12)}px;
  elevation: 2;
  shadow-color: ${({ theme }) => theme.colors.shadow};
  shadow-offset: 0px 2px;
  shadow-opacity: 0.06;
  shadow-radius: 8px;
`;

export const RefundHighlightBox = styled.View`
  background-color: ${({ theme }) => theme.colors.primary_fixed};
  border-radius: ${moderateScale(12)}px;
  padding: ${moderateScale(14)}px;
  gap: ${verticalScale(4)}px;
`;

export const TierList = styled.View`
  gap: ${verticalScale(8)}px;
  margin-top: ${verticalScale(4)}px;
`;

export const TierRow = styled.View`
  flex-direction: row;
  align-items: center;
  gap: ${scale(8)}px;
`;

export const ReasonSection = styled.View`
  gap: ${verticalScale(10)}px;
`;

export const OtherInput = styled.TextInput`
  background-color: ${({ theme }) => theme.colors.surface_container_lowest};
  border-radius: ${moderateScale(12)}px;
  padding: ${moderateScale(14)}px;
  min-height: ${verticalScale(88)}px;
  color: ${({ theme }) => theme.colors.on_surface};
  font-family: 'Plus Jakarta Sans';
  font-size: ${moderateScale(14)}px;
`;
