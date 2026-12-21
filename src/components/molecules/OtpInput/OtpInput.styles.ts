import styled from 'styled-components/native';
import { responsiveFont, scale } from '@/styles';

export const Container = styled.View`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  gap: ${scale(6)}px;
`;

export const DigitBox = styled.Pressable<{
  $focused: boolean;
  $error?: boolean;
}>`
  width: ${scale(44)}px;
  height: ${scale(54)}px;
  border-radius: ${({ theme }) => theme.roundness.md}px;
  background-color: ${({ theme, $focused, $error }) =>
    $error
      ? theme.colors.error_container
      : $focused
      ? theme.colors.surface_container_lowest
      : theme.colors.surface_container};
  align-items: center;
  justify-content: center;
  elevation: ${({ $focused }) => ($focused ? 3 : 1)};
  shadow-color: ${({ theme }) => theme.colors.shadow};
  shadow-offset: ${({ $focused }) => ($focused ? '0px 2px' : '0px 1px')};
  shadow-opacity: ${({ $focused }) => ($focused ? 0.08 : 0.03)};
  shadow-radius: ${({ $focused }) => ($focused ? 6 : 2)}px;
`;

export const DigitInput = styled.TextInput<{
  $error?: boolean;
  ref?: (el: unknown) => void;
}>`
  width: 100%;
  height: 100%;
  text-align: center;
  font-family: 'Plus Jakarta Sans';
  font-size: ${responsiveFont(20)}px;
  font-weight: 700;
  color: ${({ theme, $error }) =>
    $error ? theme.colors.on_error_container : theme.colors.on_surface};
  padding: 0px;
`;
