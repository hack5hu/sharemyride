import React from 'react';
import { ScreenShell } from '@/components/molecules/ScreenShell';
import { useTranslation } from '@/hooks/useTranslation';
import { AssignedDriverCard } from './components/AssignedDriverCard';
import { GridInfo } from './components/GridInfo';
import { PreferenceList } from './components/PreferenceList';
import { PublishFooter } from './components/PublishFooter';
import { RouteSummary } from './components/RouteSummary';
import { ScheduleCard } from './components/ScheduleCard';
import * as S from './SummaryPublishTemplate.styles';

export interface SummaryPublishTemplateProps {
  route: {
    start: string;
    end: string;
    middleStops?: string[] | null;
  };
  schedule: {
    date: string | null;
    time: string | null;
  };
  vehicle: {
    name: string;
    subText: string;
    icon: string;
    numberplate: string;
  } | null;
  pricing: {
    seatCount: number;
    pricePerSeat: string;
  };
  preferences:
    | {
        id: string;
        label: string;
        icon: string;
      }[]
    | null;
  isPublishing?: boolean;
  onBack: () => void;
  onSave: () => void;
  onPublish: () => void;
  onEditRoute?: () => void;
  onEditSchedule: () => void;
  onEditVehicle: () => void;
  onEditSeats: () => void;
  onEditPreferences: () => void;
  isVendor?: boolean;
  assignedDriverName?: string | null;
  onSelectDriver?: () => void;
  validationError?: string | null;
  canPublish?: boolean;
}

export const SummaryPublishTemplate: React.FC<SummaryPublishTemplateProps> = ({
  route,
  schedule,
  vehicle,
  pricing,
  preferences,
  onBack,
  onSave,
  onPublish,
  onEditRoute,
  onEditSchedule,
  onEditVehicle,
  onEditSeats,
  onEditPreferences,
  isVendor = false,
  assignedDriverName,
  onSelectDriver,
  isPublishing,
  validationError,
  canPublish = true,
}) => {
  const { t, translations } = useTranslation();
  const st = translations.summaryPublish;

  return (
    <ScreenShell
      title={st.headerTitle}
      onBack={onBack}
      rightElement={
        <S.SaveButton
          onPress={onSave}
          activeOpacity={0.7}
          disabled={isPublishing}
        >
          <S.SaveText disabled={isPublishing}>{t('common.save')}</S.SaveText>
        </S.SaveButton>
      }
    >
      <S.BackgroundBubble top="8%" left="-5%" />

      <S.Content>
        <S.TitleSection>
          <S.PageTitle>{st.title}</S.PageTitle>
          <S.PageSubtitle>{st.subtitle}</S.PageSubtitle>
        </S.TitleSection>

        <RouteSummary
          route={route}
          onEdit={onEditRoute}
          t={st}
          disabled={isPublishing}
        />

        <ScheduleCard
          schedule={schedule}
          validationError={validationError}
          onEdit={onEditSchedule}
          t={st}
          disabled={isPublishing}
        />

        <GridInfo
          vehicle={vehicle}
          pricing={pricing}
          onEditVehicle={onEditVehicle}
          onEditSeats={onEditSeats}
          t={st}
          disabled={isPublishing}
        />

        {isVendor && !!onSelectDriver && (
          <AssignedDriverCard
            driverName={assignedDriverName}
            onEdit={onSelectDriver}
            disabled={isPublishing}
          />
        )}

        <PreferenceList
          preferences={preferences}
          onEdit={onEditPreferences}
          t={st}
          disabled={isPublishing}
        />
      </S.Content>

      <PublishFooter
        isPublishing={isPublishing}
        validationError={validationError}
        canPublish={canPublish}
        onPublish={onPublish}
        t={st}
      />
    </ScreenShell>
  );
};
