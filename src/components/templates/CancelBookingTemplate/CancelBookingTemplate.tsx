import React from 'react';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { useTheme } from 'styled-components/native';
import { Button } from '@/components/atoms/Button';
import { Typography } from '@/components/atoms/Typography';
import { FixedFooter } from '@/components/molecules/FixedFooter';
import { ReasonSelectorItem } from '@/components/molecules/ReasonSelectorItem';
import { ScreenShell } from '@/components/molecules/ScreenShell';
import { moderateScale, verticalScale } from '@/styles';
import * as S from './CancelBookingTemplate.styles';
import { type CancelBookingTemplateProps } from './types.d';

export const CancelBookingTemplate: React.FC<CancelBookingTemplateProps> =
  React.memo(
    ({
      t,
      estimatedRefundText,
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

      const tiers = [t.tier3Plus, t.tier2To3, t.tier1To2, t.tierUnder1];

      return (
        <S.Root>
          <ScreenShell noPaddingBottom title={t.headerTitle} onBack={onBack}>
            <S.ScrollContent
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{ paddingBottom: verticalScale(140) }}
            >
              <S.Content>
                <S.PolicyCard>
                  <Typography variant="title" size="md" weight="bold">
                    {t.policyTitle}
                  </Typography>
                  <Typography
                    variant="body"
                    size="xs"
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
                  </S.RefundHighlightBox>

                  <S.TierList>
                    {tiers.map(tierText => (
                      <S.TierRow key={tierText}>
                        <MaterialIcons
                          name="info-outline"
                          size={moderateScale(16)}
                          color={theme.colors.primary}
                        />
                        <Typography
                          variant="body"
                          size="xs"
                          color={theme.colors.on_surface_variant}
                        >
                          {tierText}
                        </Typography>
                      </S.TierRow>
                    ))}
                  </S.TierList>
                </S.PolicyCard>

                <S.ReasonSection>
                  <Typography variant="title" size="sm" weight="bold">
                    {t.reasonTitle}
                  </Typography>

                  {reasons.map(reason => (
                    <ReasonSelectorItem
                      key={reason.id}
                      label={reason.label}
                      isSelected={selectedReasonId === reason.id}
                      onPress={() => onSelectReason(reason.id)}
                    />
                  ))}

                  {selectedReasonId === 'other' && (
                    <S.OtherInput
                      placeholder={t.otherPlaceholder}
                      placeholderTextColor={theme.colors.on_surface_variant}
                      value={otherReasonText}
                      onChangeText={onOtherReasonChange}
                      multiline
                      textAlignVertical="top"
                    />
                  )}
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
