import styled from 'styled-components/native';
import { Box } from '@/components/atoms/Box';
import { moderateScale, scale, verticalScale } from '@/styles';

export const Card = styled(Box)<{ $verified: boolean }>`
  background-color: ${({ theme, $verified }) =>
    $verified ? theme.colors.primary_fixed : theme.colors.surface_container_lowest};
  border-radius: ${moderateScale(20)}px;
  margin-horizontal: ${scale(16)}px;
  margin-top: ${verticalScale(12)}px;
  padding: ${moderateScale(18)}px ${scale(16)}px;
  gap: ${verticalScale(14)}px;
  elevation: 3;
  shadow-color: ${({ theme }) => theme.colors.shadow};
  shadow-offset: 0px 4px;
  shadow-opacity: 0.06;
  shadow-radius: 10px;
`;

export const HeaderRow = styled(Box)`
  flex-direction: row;
  align-items: center;
  gap: ${scale(12)}px;
`;

export const IconBadge = styled(Box)<{ $verified: boolean }>`
  width: ${moderateScale(42)}px;
  height: ${moderateScale(42)}px;
  border-radius: ${moderateScale(14)}px;
  background-color: ${({ theme, $verified }) =>
    $verified ? theme.colors.primary : `${theme.colors.primary}18`};
  align-items: center;
  justify-content: center;
`;

export const HeaderTextGroup = styled(Box)`
  flex: 1;
  gap: ${verticalScale(2)}px;
`;

export const OtpWrapper = styled(Box)`
  width: ${scale(176)}px;
  align-self: center;
  padding-vertical: ${verticalScale(4)}px;
`;

export const FeedbackBox = styled(Box)<{ $isError: boolean }>`
  background-color: ${({ theme, $isError }) =>
    $isError ? theme.colors.error_container : theme.colors.surface_container_lowest};
  border-radius: ${moderateScale(12)}px;
  padding: ${verticalScale(10)}px ${scale(12)}px;
  gap: ${verticalScale(4)}px;
`;

export const VerifiedMetaRow = styled(Box)`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  background-color: ${({ theme }) => theme.colors.surface_container_lowest};
  border-radius: ${moderateScale(14)}px;
  padding: ${verticalScale(12)}px ${scale(14)}px;
`;

export const ButtonWrapper = styled(Box)`
  width: 100%;
`;
