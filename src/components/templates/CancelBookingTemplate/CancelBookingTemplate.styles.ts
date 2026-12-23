import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import styled from 'styled-components/native';
import { Box } from '@/components/atoms/Box';
import { moderateScale, scale, verticalScale } from '@/styles';

export const Root = styled(Box)`
  flex: 1;
  background-color: ${({ theme }) => theme.colors.surface};
`;

export const ScrollContent = styled(KeyboardAwareScrollView).attrs({
  bottomOffset: verticalScale(100),
  extraKeyboardSpace: verticalScale(24),
  keyboardShouldPersistTaps: 'handled',
})`
  flex: 1;
`;

export const Content = styled(Box)`
  padding-horizontal: ${scale(16)}px;
  padding-top: ${verticalScale(16)}px;
  gap: ${verticalScale(16)}px;
`;

export const PolicyCard = styled(Box)`
  background-color: ${({ theme }) => theme.colors.surface_container_lowest};
  border-radius: ${moderateScale(20)}px;
  padding: ${moderateScale(18)}px;
  gap: ${verticalScale(14)}px;
  elevation: 2;
  shadow-color: ${({ theme }) => theme.colors.shadow};
  shadow-offset: 0px 2px;
  shadow-opacity: 0.06;
  shadow-radius: 8px;
`;

export const RefundHighlightBox = styled(Box)`
  background-color: ${({ theme }) => theme.colors.primary_fixed};
  border-radius: ${moderateScale(14)}px;
  padding: ${verticalScale(14)}px ${scale(16)}px;
  gap: ${verticalScale(4)}px;
`;

export const TierTable = styled(Box)`
  gap: ${verticalScale(4)}px;
`;

export const TierHeaderRow = styled(Box)`
  flex-direction: row;
  align-items: center;
  padding-horizontal: ${scale(10)}px;
  padding-bottom: ${verticalScale(6)}px;
`;

export const TierRow = styled(Box)<{ $active?: boolean }>`
  flex-direction: row;
  align-items: center;
  border-radius: ${moderateScale(10)}px;
  padding: ${verticalScale(9)}px ${scale(10)}px;
  background-color: ${({ theme, $active }) =>
    $active ? theme.colors.primary_fixed : theme.colors.surface_container_low};
`;

export const TierLabelCol = styled(Box)`
  flex: 1.8;
`;

export const TierValueCol = styled(Box)`
  flex: 1;
  align-items: flex-end;
`;

export const NotesBox = styled(Box)`
  background-color: ${({ theme }) => theme.colors.surface_container_low};
  border-radius: ${moderateScale(12)}px;
  padding: ${verticalScale(12)}px ${scale(14)}px;
  gap: ${verticalScale(6)}px;
`;

export const ReasonSection = styled(Box)`
  background-color: ${({ theme }) => theme.colors.surface_container_lowest};
  border-radius: ${moderateScale(20)}px;
  padding: ${moderateScale(16)}px;
  gap: ${verticalScale(10)}px;
  elevation: 2;
  shadow-color: ${({ theme }) => theme.colors.shadow};
  shadow-offset: 0px 2px;
  shadow-opacity: 0.06;
  shadow-radius: 8px;
`;

export const ReasonList = styled(Box)`
  gap: ${verticalScale(6)}px;
`;

export const ReasonRow = styled.TouchableOpacity<{ $selected: boolean }>`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  border-radius: ${moderateScale(10)}px;
  padding: ${verticalScale(10)}px ${scale(12)}px;
  background-color: ${({ theme, $selected }) =>
    $selected ? theme.colors.primary_fixed : theme.colors.surface_container_low};
`;

export const OtherInput = styled.TextInput`
  background-color: ${({ theme }) => theme.colors.surface_container_low};
  border-radius: ${moderateScale(10)}px;
  padding: ${moderateScale(12)}px;
  min-height: ${verticalScale(68)}px;
  color: ${({ theme }) => theme.colors.on_surface};
  font-family: 'Plus Jakarta Sans';
  font-size: ${moderateScale(14)}px;
`;
