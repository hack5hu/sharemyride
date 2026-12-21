import React from 'react';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useTheme } from 'styled-components/native';
import { Typography } from '@/components/atoms/Typography';
import { UserType } from '@/constants/enums';
import { useBottomSafeArea } from '@/hooks/useBottomSafeArea';
import { useAuthStore } from '@/store/useAuthStore';
import { useChatStore } from '@/store/useChatStore';
import { usePendingReviewStore } from '@/store/usePendingReviewStore';
import { verticalScale } from '@/styles';
import {
  Container,
  NavItem,
  Badge,
  ReviewBadge,
  ReviewBadgeText,
  BadgeText,
} from './BottomNav.styles';
import { type BottomTabType, type BottomNavProps } from './types';
import { useBottomNav } from './useBottomNav';

export const BottomNav: React.FC<BottomNavProps> = ({ activeTab }) => {
  const theme = useTheme();
  const { t, handlePress } = useBottomNav(activeTab);
  const { conversations, myUserId } = useChatStore();
  const userType = useAuthStore(state => state.user?.userType);
  const isDriverUser =
    String(userType || '').toUpperCase() === UserType.DRIVER;
  const pendingReviewCount = usePendingReviewStore(state => state.pendingCount);

  const unreadConversationsCount = conversations.filter(
    conv =>
      (conv.unreadCount || 0) > 0 &&
      (!myUserId || conv.lastMessage?.senderId !== myUserId),
  ).length;

  const renderItem = (tab: BottomTabType, icon: string, labelKey: string) => {
    const isActive = activeTab === tab;
    const showChatBadge = tab === 'CHATS' && unreadConversationsCount > 0;
    const showReviewBadge = tab === 'MY_RIDES' && pendingReviewCount > 0;

    return (
      <NavItem active={isActive} onPress={() => handlePress(tab)}>
        <Icon
          name={icon}
          size={24}
          color={isActive ? theme.colors.primary : theme.colors.outline}
        />
        {showChatBadge && (
          <Badge>
            <BadgeText>
              {unreadConversationsCount > 99 ? '99+' : unreadConversationsCount}
            </BadgeText>
          </Badge>
        )}
        {showReviewBadge && (
          <ReviewBadge>
            <ReviewBadgeText>
              {pendingReviewCount > 9 ? '9+' : pendingReviewCount}
            </ReviewBadgeText>
          </ReviewBadge>
        )}
        <Typography
          variant="label"
          size="sm"
          weight="bold"
          color={
            isActive ? theme.colors.primary : theme.colors.on_surface_variant
          }
          numberOfLines={1}
          align="center"
        >
          {t(`profileHub.${labelKey}`)}
        </Typography>
      </NavItem>
    );
  };

  const bottomPadding = useBottomSafeArea(verticalScale(16));

  return (
    <Container
      $paddingBottom={bottomPadding}
    >
      {renderItem('BOOK', 'directions-car', 'navBook')}
      {!isDriverUser && renderItem('PUBLISH', 'add-circle', 'navPublish')}
      {renderItem('MY_RIDES', 'history', 'navMyRides')}
      {renderItem('CHATS', 'forum', 'navChats')}
      {renderItem('PROFILE', 'account-circle', 'navProfile')}
    </Container>
  );
};
