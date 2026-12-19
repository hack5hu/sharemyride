import styled from 'styled-components/native';
import { Box } from '@/components/atoms/Box';
import { scale, verticalScale } from '@/styles';

export const ScrollContent = styled.ScrollView`
  flex: 1;
`;

export const Content = styled(Box)`
  padding-horizontal: ${scale(16)}px;
  padding-top: ${verticalScale(12)}px;
  padding-bottom: ${verticalScale(32)}px;
  gap: ${verticalScale(14)}px;
`;

export const PassengerCardWrapper = styled(Box)`
  margin-horizontal: -${scale(16)}px;
`;

export const TimelineCard = styled(Box)`
  background-color: ${({ theme }) => theme.colors.surface_container_lowest};
  border-radius: ${scale(20)}px;
  padding: ${scale(16)}px;
  gap: ${verticalScale(8)}px;
  elevation: 2;
  shadow-color: ${({ theme }) => theme.colors.shadow};
  shadow-offset: 0px 2px;
  shadow-opacity: 0.04;
  shadow-radius: 8px;
`;
