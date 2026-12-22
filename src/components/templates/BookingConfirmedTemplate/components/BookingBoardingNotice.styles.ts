import styled from 'styled-components/native';
import { moderateScale, scale } from '@/styles';

export const Notice = styled.View`
  background-color: ${({ theme }) => `${theme.colors.primary}0D`};
  border-radius: ${moderateScale(16)}px;
  padding: ${moderateScale(14)}px;
  flex-direction: row;
  align-items: flex-start;
  gap: ${scale(12)}px;
`;

export const NoticeIcon = styled.View`
  width: ${moderateScale(36)}px;
  height: ${moderateScale(36)}px;
  border-radius: ${moderateScale(12)}px;
  background-color: ${({ theme }) => `${theme.colors.primary}1A`};
  align-items: center;
  justify-content: center;
`;

export const NoticeContent = styled.View`
  flex: 1;
  gap: ${scale(4)}px;
`;
