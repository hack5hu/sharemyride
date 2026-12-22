import styled from 'styled-components/native';
import { scale, verticalScale, moderateScale } from '@/styles';

export const SectionCard = styled.View`
  background-color: ${({ theme }) => theme.colors.surface_container_lowest};
  border-radius: ${moderateScale(16)}px;
  padding: ${verticalScale(12)}px ${scale(14)}px;
`;

export const SectionLabelRow = styled.View`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  margin-bottom: ${verticalScale(4)}px;
`;

export const SectionLabelLeft = styled.View`
  flex-direction: row;
  align-items: center;
`;

export const PendingRatePill = styled.View`
  background-color: ${({ theme }) => `${theme.colors.warning}26`};
  padding-horizontal: ${scale(10)}px;
  padding-vertical: ${verticalScale(4)}px;
  border-radius: ${moderateScale(999)}px;
`;

export const SectionDot = styled.View<{ color?: string }>`
  width: ${moderateScale(8)}px;
  height: ${moderateScale(8)}px;
  border-radius: ${moderateScale(4)}px;
  background-color: ${({ theme, color }) => color || theme.colors.primary};
  margin-right: ${scale(8)}px;
`;

export const PassengerList = styled.View``;

export const PassengerCard = styled.TouchableOpacity`
  flex-direction: row;
  align-items: center;
  padding-vertical: ${verticalScale(9)}px;
  border-bottom-width: 1px;
  border-bottom-color: ${({ theme }) => `${theme.colors.outline}24`};
  gap: ${scale(10)}px;
`;

export const PassengerInfo = styled.View`
  flex: 1;
  gap: ${verticalScale(2)}px;
`;

export const NameRow = styled.View`
  flex-direction: row;
  align-items: center;
  gap: ${scale(6)}px;
`;

export const NameContent = styled.View`
  flex-shrink: 1;
`;

export const RightActionsGroup = styled.View`
  flex-direction: row;
  align-items: center;
  gap: ${scale(8)}px;
`;

export const SeatBadge = styled.View`
  align-self: flex-start;
  flex-direction: row;
  align-items: center;
  gap: ${scale(4)}px;
  background-color: ${({ theme }) => `${theme.colors.primary}12`};
  padding-horizontal: ${scale(5)}px;
  padding-vertical: ${verticalScale(2)}px;
  border-radius: ${moderateScale(6)}px;
`;

export const RemoveButton = styled.TouchableOpacity`
  width: ${moderateScale(36)}px;
  height: ${moderateScale(36)}px;
  border-radius: ${moderateScale(18)}px;
  background-color: ${({ theme }) => `${theme.colors.error}14`};
  align-items: center;
  justify-content: center;
`;

export const RateButton = styled.TouchableOpacity`
  flex-direction: row;
  align-items: center;
  gap: ${scale(4)}px;
  background-color: ${({ theme }) => `${theme.colors.warning}26`};
  padding-horizontal: ${scale(12)}px;
  padding-vertical: ${verticalScale(7)}px;
  border-radius: ${moderateScale(999)}px;
`;

export const RatedBadge = styled.View`
  flex-direction: row;
  align-items: center;
  gap: ${scale(4)}px;
  background-color: ${({ theme }) => `${theme.colors.on_surface_variant}12`};
  padding-horizontal: ${scale(10)}px;
  padding-vertical: ${verticalScale(6)}px;
  border-radius: ${moderateScale(12)}px;
`;

export const EmptyStateContainer = styled.View`
  flex-direction: row;
  align-items: center;
  gap: ${scale(8)}px;
  padding-vertical: ${verticalScale(10)}px;
`;
