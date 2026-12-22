import styled from 'styled-components/native';
import { moderateScale, scale, verticalScale } from '@/styles';

export const Container = styled.View`
  width: 100%;
`;

export const Slide = styled.View<{ $width: number }>`
  width: ${({ $width }) => $width}px;
`;

export const PagerRow = styled.View`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  padding-horizontal: ${scale(20)}px;
  margin-bottom: ${verticalScale(8)}px;
`;

export const DotsRow = styled.View`
  flex-direction: row;
  align-items: center;
  gap: ${scale(6)}px;
`;

export const Dot = styled.View<{ $active: boolean }>`
  width: ${({ $active }) => ($active ? moderateScale(16) : moderateScale(6))}px;
  height: ${moderateScale(6)}px;
  border-radius: ${moderateScale(3)}px;
  background-color: ${({ theme, $active }) =>
    $active ? theme.colors.primary : theme.colors.outline_variant};
`;

export const HintRow = styled.View`
  flex-direction: row;
  align-items: center;
  gap: ${scale(4)}px;
`;
