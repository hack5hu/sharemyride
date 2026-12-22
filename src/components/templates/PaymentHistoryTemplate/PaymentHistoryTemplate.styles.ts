import styled from 'styled-components/native';
import { moderateScale, scale, verticalScale } from '@/styles';

export const Root = styled.View`
  flex: 1;
  background-color: ${({ theme }) => theme.colors.surface};
`;

export const ListContainer = styled.View`
  flex: 1;
`;

export const SummaryCard = styled.View`
  background-color: ${({ theme }) => theme.colors.surface_container_lowest};
  border-radius: ${moderateScale(20)}px;
  padding: ${moderateScale(18)}px;
  margin-horizontal: ${scale(16)}px;
  margin-bottom: ${verticalScale(16)}px;
  gap: ${verticalScale(14)}px;
  elevation: 2;
  shadow-color: ${({ theme }) => theme.colors.shadow};
  shadow-offset: 0px 2px;
  shadow-opacity: 0.05;
  shadow-radius: 8px;
`;

export const SummaryTop = styled.View`
  gap: ${verticalScale(2)}px;
`;

export const SummaryRow = styled.View`
  flex-direction: row;
  justify-content: space-between;
  padding-top: ${verticalScale(12)}px;
  background-color: ${({ theme }) => theme.colors.surface_container_low};
  border-radius: ${moderateScale(14)}px;
  padding-horizontal: ${scale(14)}px;
  padding-bottom: ${verticalScale(12)}px;
`;

export const SummaryStat = styled.View`
  gap: ${verticalScale(2)}px;
`;

export const FooterLoader = styled.View`
  padding-vertical: ${verticalScale(16)}px;
  align-items: center;
`;

export const SectionLabel = styled.View`
  padding-horizontal: ${scale(20)}px;
  margin-bottom: ${verticalScale(8)}px;
`;

export const Card = styled.View`
  background-color: ${({ theme }) => theme.colors.surface_container_lowest};
  border-radius: ${moderateScale(16)}px;
  padding: ${moderateScale(14)}px ${scale(14)}px;
  margin-horizontal: ${scale(16)}px;
  margin-bottom: ${verticalScale(8)}px;
  gap: ${verticalScale(6)}px;
`;

export const MainRow = styled.View`
  flex-direction: row;
  align-items: center;
  gap: ${scale(12)}px;
`;

export const IconBadge = styled.View<{
  $tone: 'credit' | 'debit' | 'error' | 'info';
}>`
  width: ${moderateScale(40)}px;
  height: ${moderateScale(40)}px;
  border-radius: ${moderateScale(12)}px;
  align-items: center;
  justify-content: center;
  background-color: ${({ theme, $tone }) => {
    switch ($tone) {
      case 'credit':
        return theme.colors.primary_fixed;
      case 'error':
        return theme.colors.error_container;
      default:
        return theme.colors.surface_container_low;
    }
  }};
`;

export const TextBlock = styled.View`
  flex: 1;
  gap: ${verticalScale(2)}px;
`;

export const AmountBlock = styled.View`
  align-items: flex-end;
  gap: ${verticalScale(2)}px;
`;

export const BottomRow = styled.View`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  padding-left: ${scale(52)}px;
  gap: ${scale(8)}px;
`;

export const BottomText = styled.View`
  flex: 1;
`;

export const LinksRow = styled.View`
  flex-direction: row;
  align-items: center;
  gap: ${scale(8)}px;
`;

export const LinkButton = styled.Pressable<{ $variant?: 'primary' | 'neutral' }>`
  flex-direction: row;
  align-items: center;
  gap: ${scale(4)}px;
  padding-vertical: ${verticalScale(6)}px;
  padding-horizontal: ${scale(10)}px;
  border-radius: ${moderateScale(8)}px;
  background-color: ${({ theme, $variant }) =>
    $variant === 'primary'
      ? theme.colors.primary_fixed
      : theme.colors.surface_container_low};
`;
