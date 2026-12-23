import styled from 'styled-components/native';
import { Box } from '@/components/atoms/Box';
import { Typography } from '@/components/atoms/Typography';
import { moderateScale, scale, verticalScale } from '@/styles';

export const Container = styled(Box)`
  margin-bottom: 24px;
`;

export const HeaderRow = styled(Box)`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  margin-horizontal: ${scale(24)}px;
  margin-bottom: 12px;
`;

export const StyledTitle = styled(Typography)`
  letter-spacing: 1.5px;
  text-transform: uppercase;
`;

export const StyledScrollView = styled.ScrollView.attrs({
  contentContainerStyle: { paddingHorizontal: scale(24), gap: scale(12) },
})``;

export const PagerRow = styled(Box)`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  padding-horizontal: ${scale(24)}px;
  margin-top: ${verticalScale(12)}px;
`;

export const DotsRow = styled(Box)`
  flex-direction: row;
  align-items: center;
  gap: ${scale(6)}px;
`;

export const Dot = styled(Box)<{ $active: boolean }>`
  width: ${({ $active }) => ($active ? moderateScale(16) : moderateScale(6))}px;
  height: ${moderateScale(6)}px;
  border-radius: ${moderateScale(3)}px;
  background-color: ${({ theme, $active }) =>
    $active ? theme.colors.primary : theme.colors.outline_variant};
`;

export const HintRow = styled(Box)`
  flex-direction: row;
  align-items: center;
  gap: ${scale(4)}px;
`;
