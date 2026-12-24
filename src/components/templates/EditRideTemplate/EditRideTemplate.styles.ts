import styled from 'styled-components/native';
import { Box } from '@/components/atoms/Box';
import { Typography } from '@/components/atoms/Typography';
import { moderateScale, responsiveFont, scale, verticalScale } from '@/styles';

export const Root = styled(Box)`
  flex: 1;
  background-color: ${({ theme }) => theme.colors.surface};
`;

export const ScrollContent = styled.ScrollView.attrs({
  contentContainerStyle: {
    paddingBottom: verticalScale(130),
  },
})`
  flex: 1;
`;

export const NoticeBox = styled(Box)`
  flex-direction: row;
  align-items: center;
  gap: ${scale(10)}px;
  margin-horizontal: ${scale(20)}px;
  margin-top: ${verticalScale(12)}px;
  padding: ${moderateScale(12)}px;
  border-radius: ${moderateScale(12)}px;
  background-color: ${({ theme }) => theme.colors.surface_container_low};
`;

export const NoticeText = styled(Typography)`
  flex: 1;
`;

export const SectionWrapper = styled(Box)`
  margin-top: ${verticalScale(16)}px;
`;

export const Card = styled(Box)`
  background-color: ${({ theme }) => theme.colors.surface_container_lowest};
  border-radius: ${moderateScale(20)}px;
  padding: ${moderateScale(18)}px;
  margin-horizontal: ${scale(20)}px;
  margin-top: ${verticalScale(12)}px;
  gap: ${verticalScale(14)}px;
  elevation: 2;
  shadow-color: ${({ theme }) => theme.colors.shadow};
  shadow-offset: 0px 2px;
  shadow-opacity: 0.06;
  shadow-radius: 8px;
`;

export const CardHeader = styled(Box)`
  gap: ${verticalScale(2)}px;
`;

export const WarningBox = styled(Box)`
  flex-direction: row;
  align-items: center;
  gap: ${scale(8)}px;
  padding: ${moderateScale(10)}px;
  border-radius: ${moderateScale(10)}px;
  background-color: ${({ theme }) => theme.colors.error_container};
`;

export const WarningText = styled(Typography)`
  flex: 1;
`;

export const CounterRow = styled(Box)`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  padding-horizontal: ${scale(8)}px;
`;

export const CounterValue = styled(Box)`
  align-items: center;
  justify-content: center;
  gap: ${verticalScale(2)}px;
`;

export const CounterNumber = styled(Typography)`
  font-size: ${responsiveFont(42)}px;
  line-height: ${responsiveFont(48)}px;
`;

export const DriverList = styled(Box)`
  gap: ${verticalScale(8)}px;
`;

export const DriverRow = styled.TouchableOpacity<{
  $selected: boolean;
  $disabled?: boolean;
}>`
  flex-direction: row;
  align-items: center;
  gap: ${scale(12)}px;
  padding: ${moderateScale(12)}px;
  border-radius: ${moderateScale(14)}px;
  opacity: ${({ $disabled }) => ($disabled ? 0.5 : 1)};
  background-color: ${({ theme, $selected }) =>
    $selected ? theme.colors.primary_fixed : theme.colors.surface_container_low};
`;

export const DriverMeta = styled(Box)`
  flex: 1;
  gap: ${verticalScale(2)}px;
`;
