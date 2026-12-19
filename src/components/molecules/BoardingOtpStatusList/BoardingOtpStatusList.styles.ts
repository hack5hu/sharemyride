import styled from 'styled-components/native';
import { Box } from '@/components/atoms/Box';
import { BoardingOtpStatus } from '@/constants/enums';
import { moderateScale, scale, verticalScale } from '@/styles';

export const Container = styled(Box)`
  background-color: ${({ theme }) => theme.colors.surface_container_lowest};
  border-radius: ${moderateScale(20)}px;
  padding: ${moderateScale(16)}px ${scale(16)}px;
  gap: ${verticalScale(12)}px;
  elevation: 2;
  shadow-color: ${({ theme }) => theme.colors.shadow};
  shadow-offset: 0px 2px;
  shadow-opacity: 0.04;
  shadow-radius: 8px;
`;

export const HeaderRow = styled(Box)`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
`;

export const List = styled(Box)`
  gap: ${verticalScale(8)}px;
`;

export const Row = styled.Pressable`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  background-color: ${({ theme }) => theme.colors.surface_container_low};
  border-radius: ${moderateScale(14)}px;
  padding: ${verticalScale(10)}px ${scale(12)}px;
  gap: ${scale(10)}px;
`;

export const PassengerMeta = styled(Box)`
  flex: 1;
  gap: ${verticalScale(2)}px;
`;

export const RightColumn = styled(Box)`
  align-items: flex-end;
  gap: ${verticalScale(3)}px;
`;

export const StatusPill = styled(Box)<{ $status: BoardingOtpStatus }>`
  flex-direction: row;
  align-items: center;
  gap: ${scale(4)}px;
  border-radius: ${moderateScale(999)}px;
  padding-horizontal: ${scale(9)}px;
  padding-vertical: ${verticalScale(4)}px;
  background-color: ${({ theme, $status }) => {
    switch ($status) {
      case BoardingOtpStatus.VERIFIED:
        return theme.colors.primary_fixed;
      case BoardingOtpStatus.INVALID:
      case BoardingOtpStatus.LOCKED:
      case BoardingOtpStatus.EXPIRED:
        return theme.colors.error_container;
      default:
        return `${theme.colors.warning}26`;
    }
  }};
`;

export const EmptyBox = styled(Box)`
  background-color: ${({ theme }) => theme.colors.surface_container_low};
  border-radius: ${moderateScale(14)}px;
  padding: ${verticalScale(16)}px ${scale(12)}px;
  align-items: center;
`;

export const ContactRow = styled(Box)`
  flex-direction: row;
  align-items: center;
  gap: ${scale(8)}px;
  margin-top: ${verticalScale(4)}px;
`;

export const ContactPill = styled.Pressable`
  flex-direction: row;
  align-items: center;
  gap: ${scale(4)}px;
  background-color: ${({ theme }) => theme.colors.surface_container_lowest};
  border-radius: ${moderateScale(999)}px;
  padding-horizontal: ${scale(8)}px;
  padding-vertical: ${verticalScale(4)}px;
`;
