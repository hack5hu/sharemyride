import styled from 'styled-components/native';
import { Box } from '@/components/atoms/Box';
import { moderateScale, scale, verticalScale } from '@/styles';

export const Root = styled(Box)`
  flex: 1;
  background-color: ${({ theme }) => theme.colors.surface};
`;

export const SearchWrapper = styled(Box)`
  padding-horizontal: ${scale(16)}px;
  padding-top: ${verticalScale(12)}px;
  padding-bottom: ${verticalScale(8)}px;
`;

export const SearchBox = styled(Box)`
  flex-direction: row;
  align-items: center;
  gap: ${scale(8)}px;
  background-color: ${({ theme }) => theme.colors.surface_container_lowest};
  border-radius: ${moderateScale(14)}px;
  padding-horizontal: ${scale(14)}px;
  padding-vertical: ${verticalScale(10)}px;
`;

export const SearchInput = styled.TextInput`
  flex: 1;
  color: ${({ theme }) => theme.colors.on_surface};
  font-family: 'Plus Jakarta Sans';
  font-size: ${moderateScale(14)}px;
  padding: 0px;
`;

export const ScrollContent = styled.ScrollView`
  flex: 1;
`;

export const List = styled(Box)`
  padding-horizontal: ${scale(16)}px;
  padding-top: ${verticalScale(8)}px;
  padding-bottom: ${verticalScale(120)}px;
  gap: ${verticalScale(10)}px;
`;

export const OptionCard = styled.Pressable<{
  $selected?: boolean;
  $disabled?: boolean;
}>`
  flex-direction: row;
  align-items: center;
  gap: ${scale(12)}px;
  border-radius: ${moderateScale(16)}px;
  padding: ${moderateScale(14)}px;
  opacity: ${({ $disabled }) => ($disabled ? 0.5 : 1)};
  background-color: ${({ theme, $selected }) =>
    $selected
      ? theme.colors.primary_fixed
      : theme.colors.surface_container_lowest};
`;

export const OptionMeta = styled(Box)`
  flex: 1;
  gap: ${verticalScale(2)}px;
`;

export const HeaderAddButton = styled.TouchableOpacity`
  flex-direction: row;
  align-items: center;
  gap: ${scale(4)}px;
  padding-horizontal: ${scale(12)}px;
  padding-vertical: ${verticalScale(6)}px;
  border-radius: ${moderateScale(20)}px;
  background-color: ${({ theme }) => theme.colors.primary_fixed};
`;
