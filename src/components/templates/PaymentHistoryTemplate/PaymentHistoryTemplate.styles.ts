import styled from 'styled-components/native';
import { moderateScale, scale, verticalScale } from '@/styles';

export const Root = styled.View`
  flex: 1;
  background-color: ${({ theme }) => theme.colors.surface};
`;

export const ListContainer = styled.View`
  flex: 1;
`;

export const SummaryStrip = styled.View`
  flex-direction: row;
  gap: ${scale(10)}px;
  margin-horizontal: ${scale(16)}px;
  margin-bottom: ${verticalScale(12)}px;
`;

export const SummaryTile = styled.View`
  flex: 1;
  background-color: ${({ theme }) => theme.colors.surface_container_lowest};
  border-radius: ${moderateScale(14)}px;
  padding: ${moderateScale(14)}px;
  gap: ${verticalScale(4)}px;
  elevation: 1;
  shadow-color: ${({ theme }) => theme.colors.shadow};
  shadow-offset: 0px 1px;
  shadow-opacity: 0.04;
  shadow-radius: 6px;
`;

export const RefundNote = styled.View`
  background-color: ${({ theme }) => theme.colors.secondary_fixed};
  border-radius: ${moderateScale(10)}px;
  padding: ${moderateScale(10)}px ${scale(12)}px;
`;

export const FooterLoader = styled.View`
  padding-vertical: ${verticalScale(16)}px;
  align-items: center;
`;

export const Card = styled.View`
  background-color: ${({ theme }) => theme.colors.surface_container_lowest};
  border-radius: ${moderateScale(16)}px;
  padding: ${moderateScale(18)}px;
  margin-horizontal: ${scale(16)}px;
  margin-bottom: ${verticalScale(12)}px;
  gap: ${verticalScale(10)}px;
  elevation: 2;
  shadow-color: ${({ theme }) => theme.colors.shadow};
  shadow-offset: 0px 2px;
  shadow-opacity: 0.05;
  shadow-radius: 8px;
`;

export const TopRow = styled.View`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  gap: ${scale(8)}px;
`;

export const RouteBox = styled.View`
  flex: 1;
  gap: ${verticalScale(2)}px;
`;

export const StatusBadge = styled.View`
  background-color: ${({ theme }) => theme.colors.primary_fixed};
  border-radius: ${moderateScale(8)}px;
  padding: ${verticalScale(4)}px ${scale(10)}px;
`;

export const MetaGrid = styled.View`
  gap: ${verticalScale(4)}px;
  background-color: ${({ theme }) => theme.colors.surface_container_low};
  border-radius: ${moderateScale(10)}px;
  padding: ${moderateScale(12)}px;
`;

export const MetaRow = styled.View`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
`;

export const ActionsRow = styled.View`
  flex-direction: row;
  gap: ${scale(10)}px;
  margin-top: ${verticalScale(4)}px;
`;

export const ActionPrimary = styled.View`
  flex: 2;
`;

export const ActionSecondary = styled.View`
  flex: 1;
`;
