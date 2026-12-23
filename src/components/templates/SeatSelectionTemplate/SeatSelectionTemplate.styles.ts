import styled from 'styled-components/native';
import { Typography } from '@/components/atoms/Typography';
import { scale, verticalScale, moderateScale, responsiveFont } from '@/styles';


export const ContentScroll = styled.ScrollView.attrs({
  contentContainerStyle: {
    paddingBottom: verticalScale(150),
  },
})`
  flex: 1;
`;

export const HeaderRight = styled.View`
  flex-direction: row;
  align-items: center;
  gap: ${scale(12)}px;
`;

export const DriverMeta = styled.View`
  align-items: flex-end;
`;

export const BriefingCard = styled.View`
  background-color: ${({ theme }) => theme.colors.surface_container_lowest};
  border-radius: ${moderateScale(12)}px;
  padding: ${moderateScale(20)}px;
  margin-horizontal: ${scale(24)}px;
  margin-top: ${verticalScale(12)}px;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  elevation: 2;
  shadow-color: ${({ theme }) => theme.colors.shadow};
  shadow-offset: 0px 4px;
  shadow-opacity: 0.04;
  shadow-radius: 20px;
`;

export const IconCircle = styled.View`
  width: ${moderateScale(48)}px;
  height: ${moderateScale(48)}px;
  background-color: ${({ theme }) => theme.colors.primary_container}1A;
  border-radius: 9999px;
  align-items: center;
  justify-content: center;
`;

export const FixedFooter = styled.View`
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding-horizontal: ${scale(24)}px;
  padding-top: ${verticalScale(16)}px;
  padding-bottom: ${verticalScale(8)}px;
  background-color: ${({ theme }) => theme.colors.surface};
  elevation: 8;
  shadow-color: ${({ theme }) => theme.colors.shadow};
  shadow-offset: 0px -4px;
  shadow-opacity: 0.08;
  shadow-radius: 12px;
`;

export const TitleContainer = styled.View`
  padding-horizontal: ${scale(24)}px;
  margin-top: ${verticalScale(12)}px;
  margin-bottom: ${verticalScale(8)}px;
  gap: ${verticalScale(4)}px;
`;

export const VehicleListWrapper = styled.View`
  margin-top: ${verticalScale(16)}px;
`;

export const LegendWrapper = styled.View`
  margin-top: ${verticalScale(16)}px;
`;

export const FloorPlanWrapper = styled.View`
  margin-top: ${verticalScale(16)}px;
`;

export const EmptyStateContainer = styled.View`
  margin-top: ${verticalScale(32)}px;
  align-items: center;
  justify-content: center;
  padding: ${scale(24)}px;
`;

export const EmptyStateText = styled(Typography as any)`
  text-align: center;
`;

export const CounterCard = styled.View`
  background-color: ${({ theme }) => theme.colors.surface_container_lowest};
  border-radius: ${moderateScale(24)}px;
  padding-horizontal: ${scale(24)}px;
  padding-vertical: ${verticalScale(32)}px;
  margin-horizontal: ${scale(24)}px;
  margin-top: ${verticalScale(24)}px;
  align-items: center;
  gap: ${verticalScale(24)}px;
  elevation: 2;
  shadow-color: ${({ theme }) => theme.colors.shadow};
  shadow-offset: 0px 4px;
  shadow-opacity: 0.06;
  shadow-radius: 16px;
`;

export const CounterRow = styled.View`
  width: 100%;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  padding-horizontal: ${scale(8)}px;
`;

export const CounterValueWrapper = styled.View`
  align-items: center;
  justify-content: center;
  min-width: ${scale(100)}px;
  gap: ${verticalScale(4)}px;
`;

export const CounterNumber = styled(Typography)`
  font-size: ${responsiveFont(56)}px;
  line-height: ${responsiveFont(64)}px;
`;

export const SeatIconsRow = styled.View`
  flex-direction: row;
  align-items: center;
  justify-content: center;
  gap: ${scale(10)}px;
  flex-wrap: wrap;
`;

export const SeatIconBadge = styled.View<{ $active: boolean }>`
  width: ${moderateScale(44)}px;
  height: ${moderateScale(44)}px;
  border-radius: ${moderateScale(14)}px;
  align-items: center;
  justify-content: center;
  background-color: ${({ theme, $active }) =>
    $active ? theme.colors.primary : theme.colors.surface_container_high};
`;
