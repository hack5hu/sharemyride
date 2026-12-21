import styled from 'styled-components/native';
import { Box } from '@/components/atoms/Box';
import { moderateScale, scale, verticalScale } from '@/styles';

export const Root = styled(Box)`
  flex: 1;
  background-color: ${({ theme }) => theme.colors.surface};
`;

export const ScrollContent = styled.ScrollView`
  flex: 1;
`;

export const Content = styled(Box)`
  padding-horizontal: ${scale(16)}px;
  padding-top: ${verticalScale(12)}px;
  padding-bottom: ${verticalScale(32)}px;
  gap: ${verticalScale(14)}px;
`;

export const FormCard = styled(Box)`
  background-color: ${({ theme }) => theme.colors.surface_container_lowest};
  border-radius: ${moderateScale(18)}px;
  padding: ${moderateScale(16)}px;
  gap: ${verticalScale(10)}px;
  elevation: 2;
  shadow-color: ${({ theme }) => theme.colors.shadow};
  shadow-offset: 0px 2px;
  shadow-opacity: 0.05;
  shadow-radius: 8px;
`;

export const Input = styled.TextInput<{ $disabled?: boolean }>`
  background-color: ${({ theme, $disabled }) =>
    $disabled
      ? theme.colors.surface_container
      : theme.colors.surface_container_low};
  border-radius: ${moderateScale(12)}px;
  padding: ${verticalScale(12)}px ${scale(14)}px;
  color: ${({ theme, $disabled }) =>
    $disabled ? theme.colors.on_surface_variant : theme.colors.on_surface};
  font-family: 'Plus Jakarta Sans';
  font-size: ${moderateScale(14)}px;
  opacity: ${({ $disabled }) => ($disabled ? 0.7 : 1)};
`;

export const FormActions = styled(Box)`
  flex-direction: row;
  gap: ${scale(10)}px;
  margin-top: ${verticalScale(4)}px;
`;

export const ActionCell = styled(Box)`
  flex: 1;
`;

export const DriverList = styled(Box)`
  gap: ${verticalScale(10)}px;
`;

export const DriverRow = styled(Box)`
  flex-direction: row;
  align-items: center;
  background-color: ${({ theme }) => theme.colors.surface_container_lowest};
  border-radius: ${moderateScale(16)}px;
  padding: ${moderateScale(14)}px;
  gap: ${scale(12)}px;
  elevation: 1;
  shadow-color: ${({ theme }) => theme.colors.shadow};
  shadow-offset: 0px 1px;
  shadow-opacity: 0.04;
  shadow-radius: 6px;
`;

export const DriverInfo = styled(Box)`
  flex: 1;
  gap: ${verticalScale(2)}px;
`;

export const IconActions = styled(Box)`
  flex-direction: row;
  align-items: center;
  gap: ${scale(8)}px;
`;

export const IconPill = styled.Pressable<{ $danger?: boolean }>`
  width: ${moderateScale(36)}px;
  height: ${moderateScale(36)}px;
  border-radius: ${moderateScale(10)}px;
  align-items: center;
  justify-content: center;
  background-color: ${({ theme, $danger }) =>
    $danger ? theme.colors.error_container : theme.colors.surface_container_low};
`;

export const ErrorBox = styled(Box)`
  background-color: ${({ theme }) => theme.colors.error_container};
  border-radius: ${moderateScale(10)}px;
  padding: ${verticalScale(8)}px ${scale(12)}px;
`;
