import React from 'react';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { Button } from '@/components/atoms/Button';
import { InfoBar } from '@/components/molecules/InfoBar';
import { ScreenShell } from '@/components/molecules/ScreenShell';
import { FeatureToggle } from '@/config/featureToggles';
import { useFeatureToggle } from '@/hooks/useFeatureToggle';
import { moderateScale } from '@/styles';
import {
  MainContent,
  CenteredContent,
  BoardingNotice,
  SuccessIconWrapper,
  Title,
  Subtitle,
  NoticeCard,
  NoticeHeader,
  NoticeText,
  InfoCard,
  InfoHeader,
  InfoTitle,
  InfoText,
  ActionArea,
} from './PublishSuccessTemplate.styles';
import { type PublishSuccessTemplateProps } from './types.d';

export const PublishSuccessTemplate: React.FC<PublishSuccessTemplateProps> = ({
  handleGoToMyRides,
  handleShareResult,
  t,
  theme,
  skippedMessage,
}) => {
  const showShareDetails = useFeatureToggle(FeatureToggle.SHARE_RIDE_DETAILS);

  return (
    <ScreenShell>
      <MainContent>
        <CenteredContent>
          <SuccessIconWrapper>
            <MaterialIcons
              name="check"
              size={moderateScale(56)}
              color={theme.colors.on_primary}
            />
          </SuccessIconWrapper>

          <Title>{t.title}</Title>
          <Subtitle>{t.subtitle}</Subtitle>

          <BoardingNotice>
            <InfoBar
              title={t.boardingNoticeTitle}
              subtitle={t.boardingNoticeText}
              variant="success"
            />
          </BoardingNotice>

          {skippedMessage ? (
            <NoticeCard>
              <NoticeHeader>
                <MaterialIcons
                  name="warning-amber"
                  size={moderateScale(20)}
                  color={theme.colors.warning || '#f59e0b'}
                />
                <NoticeText>{skippedMessage}</NoticeText>
              </NoticeHeader>
            </NoticeCard>
          ) : null}

          <InfoCard>
            <InfoHeader>
              <MaterialIcons
                name="security"
                size={moderateScale(20)}
                color={theme.colors.primary}
              />
              <InfoTitle>{t.infoTitle}</InfoTitle>
            </InfoHeader>
            <InfoText>{t.infoText}</InfoText>
          </InfoCard>
        </CenteredContent>
      </MainContent>

      <ActionArea>
        <Button
          onPress={handleGoToMyRides}
          icon="arrow-forward"
          iconPosition="right"
        >
          {t.primaryCTA}
        </Button>

        {showShareDetails && (
          <Button onPress={handleShareResult} variant="secondary">
            {t.secondaryCTA}
          </Button>
        )}
      </ActionArea>
    </ScreenShell>
  );
};
