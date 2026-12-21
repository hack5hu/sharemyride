import React from 'react';
import { useTheme } from 'styled-components/native';
import { Avatar } from '@/components/atoms/Avatar';
import { Box } from '@/components/atoms/Box';
import { Typography } from '@/components/atoms/Typography';
import { useLocale } from '@/constants/localization';
import { moderateScale, scale } from '@/styles';
import {
  GlassCard,
  SectionHeader,
  SectionLabel,
  EditButton,
  StyledEditIcon,
} from './ScheduleCard.styles';

interface AssignedDriverCardProps {
  driverName?: string | null;
  onEdit: () => void;
  disabled?: boolean;
}

export const AssignedDriverCard: React.FC<AssignedDriverCardProps> = React.memo(
  ({ driverName, onEdit, disabled }) => {
    const theme = useTheme();
    const { vendor: tVendor } = useLocale();
    const displayName = driverName || tVendor.driveMyselfTitle;
    const sublabel = driverName
      ? tVendor.assignedDriverTitle
      : tVendor.driveMyselfSubtitle;

    return (
      <GlassCard>
        <SectionHeader>
          <SectionLabel>
            {tVendor.assignedDriverTitle.toUpperCase()}
          </SectionLabel>
          <EditButton onPress={onEdit} activeOpacity={0.7} disabled={disabled}>
            <StyledEditIcon
              name="edit"
              size={moderateScale(16)}
              color={theme.colors.primary}
              $disabled={disabled}
            />
          </EditButton>
        </SectionHeader>

        <Box flexDirection="row" alignItems="center" gap={scale(12)}>
          <Avatar
            placeholder={driverName || tVendor.mePlaceholder}
            size="sm"
          />
          <Box flex={1}>
            <Typography variant="title" size="sm" weight="bold">
              {displayName}
            </Typography>
            <Typography
              variant="body"
              size="xs"
              color={theme.colors.on_surface_variant}
            >
              {sublabel}
            </Typography>
          </Box>
        </Box>
      </GlassCard>
    );
  },
);

AssignedDriverCard.displayName = 'AssignedDriverCard';
