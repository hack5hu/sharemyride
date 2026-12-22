import React from 'react';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { useTheme } from 'styled-components/native';
import { Typography } from '@/components/atoms/Typography';
import { moderateScale } from '@/styles';
import * as S from './BookingBoardingNotice.styles';

interface Props {
  title: string;
  message: string;
}

export const BookingBoardingNotice = React.memo(({ title, message }: Props) => {
  const theme = useTheme();

  return (
    <S.Notice>
      <S.NoticeIcon>
        <MaterialIcons
          name="dialpad"
          size={moderateScale(21)}
          color={theme.colors.primary}
        />
      </S.NoticeIcon>
      <S.NoticeContent>
        <Typography
          variant="body"
          size="md"
          weight="bold"
          color={theme.colors.on_surface}
        >
          {title}
        </Typography>
        <Typography
          variant="body"
          size="sm"
          color={theme.colors.on_surface_variant}
        >
          {message}
        </Typography>
      </S.NoticeContent>
    </S.Notice>
  );
});
