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

export const Card = styled.View`
  background-color: ${({ theme }) => theme.colors.surface_container_lowest};
  border-radius: ${moderateScale(16)}px;
  padding: ${moderateScale(20)}px;
  elevation: 2;
  shadow-color: ${({ theme }) => theme.colors.shadow};
  shadow-offset: 0px 2px;
  shadow-opacity: 0.06;
  shadow-radius: 8px;
`;

export const DateHeading = styled.View`
  margin-bottom: ${verticalScale(16)}px;
`;

export const TimelineBlock = styled.View`
  gap: ${verticalScale(4)}px;
`;

export const StopRow = styled.View`
  flex-direction: row;
  align-items: flex-start;
  gap: ${scale(12)}px;
`;

export const TimeColumn = styled.View`
  width: ${scale(76)}px;
  padding-top: ${verticalScale(2)}px;
`;

export const TrackColumn = styled.View`
  width: ${scale(16)}px;
  align-items: center;
  padding-top: ${verticalScale(5)}px;
`;

export const Dot = styled.View`
  width: ${moderateScale(10)}px;
  height: ${moderateScale(10)}px;
  border-radius: ${moderateScale(5)}px;
  background-color: ${({ theme }) => theme.colors.primary};
`;

export const TrackLine = styled.View`
  width: ${scale(2)}px;
  height: ${verticalScale(44)}px;
  background-color: ${({ theme }) => theme.colors.outline_variant};
  margin-vertical: ${verticalScale(2)}px;
`;

export const StopDetails = styled.View`
  flex: 1;
  gap: ${verticalScale(2)}px;
`;

export const DriverDivider = styled.View`
  height: ${verticalScale(1)}px;
  background-color: ${({ theme }) => theme.colors.surface_container};
  margin-vertical: ${verticalScale(16)}px;
`;

export const DriverRow = styled.View`
  flex-direction: row;
  align-items: center;
  gap: ${scale(14)}px;
`;

export const AvatarWrapper = styled.View`
  position: relative;
`;

export const BadgePin = styled.View`
  position: absolute;
  bottom: -${verticalScale(2)}px;
  right: -${scale(2)}px;
`;

export const DriverMeta = styled.View`
  flex: 1;
  gap: ${verticalScale(2)}px;
`;

export const RatingRow = styled.View`
  flex-direction: row;
  align-items: center;
  gap: ${scale(4)}px;
`;

export const PriceRow = styled.View`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  margin-top: ${verticalScale(12)}px;
  gap: ${scale(12)}px;
`;

export const PriceLeft = styled.View`
  flex: 1;
  gap: ${verticalScale(4)}px;
`;
