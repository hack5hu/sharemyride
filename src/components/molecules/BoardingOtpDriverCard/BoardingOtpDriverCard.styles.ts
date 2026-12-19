import styled from 'styled-components/native';
import { Box } from '@/components/atoms/Box';
import { moderateScale, scale, verticalScale } from '@/styles';

export const Card = styled(Box)`
  background-color: ${({ theme }) => theme.colors.surface_container_lowest};
  border-radius: ${moderateScale(20)}px;
  padding: ${moderateScale(18)}px ${scale(16)}px;
  gap: ${verticalScale(14)}px;
  elevation: 3;
  shadow-color: ${({ theme }) => theme.colors.shadow};
  shadow-offset: 0px 4px;
  shadow-opacity: 0.06;
  shadow-radius: 10px;
`;

export const TopRow = styled(Box)`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  gap: ${scale(10)}px;
`;

export const TitleGroup = styled(Box)`
  flex-direction: row;
  align-items: center;
  gap: ${scale(10)}px;
  flex: 1;
`;

export const IconBadge = styled(Box)`
  width: ${moderateScale(38)}px;
  height: ${moderateScale(38)}px;
  border-radius: ${moderateScale(12)}px;
  background-color: ${({ theme }) => `${theme.colors.primary}18`};
  align-items: center;
  justify-content: center;
`;

export const TitleTextGroup = styled(Box)`
  flex: 1;
  gap: ${verticalScale(2)}px;
`;

export const ProgressPill = styled(Box)<{ $allVerified: boolean }>`
  background-color: ${({ theme, $allVerified }) =>
    $allVerified ? theme.colors.primary_fixed : theme.colors.surface_container};
  border-radius: ${moderateScale(999)}px;
  padding-horizontal: ${scale(10)}px;
  padding-vertical: ${verticalScale(5)}px;
`;

export const DigitsRow = styled(Box)`
  flex-direction: row;
  justify-content: center;
  align-items: center;
  gap: ${scale(14)}px;
  padding-vertical: ${verticalScale(6)}px;
`;

export const DigitTile = styled(Box)`
  width: ${scale(62)}px;
  height: ${verticalScale(64)}px;
  border-radius: ${moderateScale(16)}px;
  background-color: ${({ theme }) => theme.colors.primary_fixed};
  align-items: center;
  justify-content: center;
`;

export const ErrorBox = styled(Box)`
  background-color: ${({ theme }) => theme.colors.error_container};
  border-radius: ${moderateScale(12)}px;
  padding: ${verticalScale(10)}px ${scale(12)}px;
  align-items: center;
`;

export const ActionsRow = styled(Box)`
  flex-direction: row;
  justify-content: center;
  align-items: center;
  gap: ${scale(10)}px;
`;

export const ActionPill = styled.Pressable`
  flex-direction: row;
  align-items: center;
  gap: ${scale(6)}px;
  background-color: ${({ theme }) => theme.colors.surface_container_low};
  border-radius: ${moderateScale(999)}px;
  padding-horizontal: ${scale(14)}px;
  padding-vertical: ${verticalScale(8)}px;
`;
