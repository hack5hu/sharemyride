import React from 'react';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useTheme } from 'styled-components/native';
import { Button } from '@/components/atoms/Button';
import { Typography } from '@/components/atoms/Typography';
import { FixedFooter } from '@/components/molecules/FixedFooter';
import { ScreenShell } from '@/components/molecules/ScreenShell';
import { moderateScale, verticalScale } from '@/styles';
import * as S from './CancelBookingTemplate.styles';
import { type CancelBookingTemplateProps } from './types.d';

export const CancelBookingTemplate: React.FC<CancelBookingTemplateProps> =
  React.memo(
    ({
      t,
      estimatedRefundText,
      activeTier,
      tiers,
      reasons,
      selectedReasonId,
      otherReasonText,
      isCancelling,
      onSelectReason,
      onOtherReasonChange,
      onConfirmCancel,
      onBack,
    }) => {
      const theme = useTheme();
      const isSubmitDisabled =
        isCancelling ||
        !selectedReasonId ||
        (selectedReasonId === 'other' && !otherReasonText.trim());

      return (
        <S.Root>
          <ScreenShell noPaddingBottom title={t.headerTitle} onBack={onBack}>
            <S.ScrollContent
              showsVerticalScrollIndicator={false}
              keyboardShouldPersistTaps="handled"
              contentContainerStyle={{ paddingBottom: verticalScale(140) }}
            >
              <S.Content>
                <S.PolicyCard>
                  <Typography variant="title" size="md" weight="bold">
                    {t.policyTitle}
                  </Typography>
                  <Typography
                    variant="body"
                    size="sm"
                    color={theme.colors.on_surface_variant}
                  >
                    {t.policySubtitle}
                  </Typography>

                  <S.RefundHighlightBox>
                    <Typography
                      variant="label"
                      size="xs"
                      weight="bold"
                      color={theme.colors.on_primary_fixed_variant}
                    >
                      {t.estimatedRefundLabel.toUpperCase()}
                    </Typography>
                    <Typography
                      variant="title"
                      size="md"
                      weight="bold"
                      color={theme.colors.on_primary_fixed}
                    >
                      {estimatedRefundText}
                    </Typography>
                    <Typography
                      variant="body"
                      size="xs"
                      color={theme.colors.on_primary_fixed_variant}
                    >
                      {t.varyNote}
                    </Typography>
                  </S.RefundHighlightBox>

                  <S.TierTable>
                    <S.TierHeaderRow>
                      <S.TierLabelCol>
                        <Typography
                          variant="label"
                          size="xs"
                          weight="bold"
                          color={theme.colors.on_surface_variant}
                        >
                          Timing
                        </Typography>
                      </S.TierLabelCol>
                      <S.TierValueCol>
                        <Typography
                          variant="label"
                          size="xs"
                          weight="bold"
                          color={theme.colors.on_surface_variant}
                        >
                          Retained
                        </Typography>
                      </S.TierValueCol>
                      <S.TierValueCol>
                        <Typography
                          variant="label"
                          size="xs"
                          weight="bold"
                          color={theme.colors.on_surface_variant}
                        >
                          Back
                        </Typography>
                      </S.TierValueCol>
                    </S.TierHeaderRow>

                    {tiers.map(row => {
                      const isActive = row.tier === activeTier;
                      const textColor = isActive
                        ? theme.colors.on_primary_fixed
                        : theme.colors.on_surface;

                      return (
                        <S.TierRow key={row.tier} $active={isActive}>
                          <S.TierLabelCol>
                            <Typography
                              variant="body"
                              size="sm"
                              weight={isActive ? 'bold' : 'regular'}
                              color={textColor}
                            >
                              {row.label}
                            </Typography>
                          </S.TierLabelCol>
                          <S.TierValueCol>
                            <Typography
                              variant="body"
                              size="sm"
                              weight={isActive ? 'bold' : 'medium'}
                              color={
                                isActive
                                  ? theme.colors.on_primary_fixed
                                  : theme.colors.on_surface_variant
                              }
                            >
                              {row.retainedPercent}%
                            </Typography>
                          </S.TierValueCol>
                          <S.TierValueCol>
                            <Typography
                              variant="body"
                              size="sm"
                              weight="bold"
                              color={
                                isActive
                                  ? theme.colors.primary
                                  : theme.colors.on_surface
                              }
                            >
                              {row.backPercent}%
                            </Typography>
                          </S.TierValueCol>
                        </S.TierRow>
                      );
                    })}
                  </S.TierTable>

                  <S.NotesBox>
                    <Typography
                      variant="body"
                      size="sm"
                      color={theme.colors.on_surface_variant}
                    >
                      {t.rebookedNote}
                    </Typography>
                    <Typography
                      variant="body"
                      size="sm"
                      color={theme.colors.on_surface_variant}
                    >
                      {t.checkedInNote}
                    </Typography>
                  </S.NotesBox>
                </S.PolicyCard>

                <S.ReasonSection>
                  <Typography variant="title" size="md" weight="bold">
                    {t.reasonTitle}
                  </Typography>

                  <S.ReasonList>
                    {reasons.map(reason => {
                      const isSelected = selectedReasonId === reason.id;

                      return (
                        <S.ReasonRow
                          key={reason.id}
                          $selected={isSelected}
                          activeOpacity={0.7}
                          onPress={() => onSelectReason(reason.id)}
                        >
                          <Typography
                            variant="body"
                            size="sm"
                            weight={isSelected ? 'bold' : 'medium'}
                            color={
                              isSelected
                                ? theme.colors.on_primary_fixed
                                : theme.colors.on_surface
                            }
                          >
                            {reason.label}
                          </Typography>
                          <Icon
                            name={
                              isSelected
                                ? 'radio-button-checked'
                                : 'radio-button-unchecked'
                            }
                            size={moderateScale(20)}
                            color={
                              isSelected
                                ? theme.colors.primary
                                : theme.colors.on_surface_variant
                            }
                          />
                        </S.ReasonRow>
                      );
                    })}
                  </S.ReasonList>

                  <S.OtherInput
                    placeholder={t.otherPlaceholder}
                    placeholderTextColor={theme.colors.on_surface_variant}
                    value={otherReasonText}
                    onChangeText={onOtherReasonChange}
                    multiline
                    textAlignVertical="top"
                  />
                </S.ReasonSection>
              </S.Content>
            </S.ScrollContent>

            <FixedFooter>
              <Button
                variant="primary"
                loading={isCancelling}
                disabled={isSubmitDisabled}
                onPress={onConfirmCancel}
              >
                {t.confirmButton}
              </Button>
            </FixedFooter>
          </ScreenShell>
        </S.Root>
      );
    },
  );

CancelBookingTemplate.displayName = 'CancelBookingTemplate';
