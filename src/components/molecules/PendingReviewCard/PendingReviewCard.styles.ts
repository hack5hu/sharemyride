import styled from 'styled-components/native';
import { Box } from '@/components/atoms/Box';
import { moderateScale, scale, verticalScale } from '@/styles';

export const CardContainer = styled(Box)`
  background-color: ${({ theme }) => theme.colors.surface_container_low};
  border-radius: ${moderateScale(16)}px;
  padding: ${moderateScale(14)}px ${scale(14)}px;
  gap: ${verticalScale(10)}px;
`;

export const TopRow = styled(Box)`
  flex-direction: row;
  align-items: flex-start;
  gap: ${scale(12)}px;
`;

export const IconBadge = styled(Box)`
  width: ${moderateScale(38)}px;
  height: ${moderateScale(38)}px;
  border-radius: ${moderateScale(12)}px;
  background-color: ${({ theme }) => `${theme.colors.primary}18`};
  align-items: center;
  justify-content: center;
`;

export const TextBlock = styled(Box)`
  flex: 1;
  gap: ${verticalScale(2)}px;
`;

export const DismissButton = styled.Pressable`
  padding: ${moderateScale(4)}px;
  border-radius: ${moderateScale(999)}px;
`;

export const ActionRow = styled(Box)`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
`;

export const PendingBadge = styled(Box)`
  background-color: ${({ theme }) => `${theme.colors.warning}26`};
  border-radius: ${moderateScale(999)}px;
  padding-horizontal: ${scale(10)}px;
  padding-vertical: ${verticalScale(4)}px;
`;

export const PendingSpacer = styled(Box)``;

export const RateActionPill = styled.Pressable`
  background-color: ${({ theme }) => theme.colors.primary};
  border-radius: ${moderateScale(999)}px;
  padding-horizontal: ${scale(16)}px;
  padding-vertical: ${verticalScale(7)}px;
  align-items: center;
  justify-content: center;
`;
