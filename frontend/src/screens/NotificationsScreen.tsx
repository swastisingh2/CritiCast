import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useNotifications } from '../hooks/useMovies';
import { colors, spacing, typography } from '../theme';

const iconMap: Record<string, string> = {
  upvote: '👍',
  watchlist: '📈',
  rating: '⭐',
  helpful: '👍',
  spoiler_warning: '⚠️',
  activity: '👤',
};

export function NotificationsScreen() {
  const { data: notifications, isLoading } = useNotifications();
  const list = notifications ?? [];
  const unreadCount = list.filter((n) => !n.read).length;

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      <View style={styles.header}>
        <Text style={styles.title}>🔔 Notifications</Text>
        {unreadCount > 0 && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{unreadCount} new</Text>
          </View>
        )}
      </View>
      {isLoading ? (
        <Text style={styles.hint}>Loading...</Text>
      ) : (
        list.map((n) => (
          <View
            key={n.id}
            style={[styles.card, !n.read && styles.cardUnread]}
          >
            <Text style={styles.icon}>{iconMap[n.type] ?? '•'}</Text>
            <View style={styles.cardBody}>
              <Text style={styles.cardTitle}>{n.title}</Text>
              {n.body ? (
                <Text style={styles.cardBodyText}>{n.body}</Text>
              ) : null}
              <Text style={styles.cardTime}>{n.createdAt}</Text>
            </View>
            {!n.read && <View style={styles.unreadDot} />}
          </View>
        ))
      )}
      <View style={{ height: 100 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xl,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.xl,
    gap: spacing.sm,
  },
  title: {
    ...typography.largeTitle,
  },
  badge: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: 14,
  },
  badgeText: {
    ...typography.caption,
    color: colors.primaryText,
    fontWeight: '600',
  },
  hint: {
    ...typography.bodySecondary,
    textAlign: 'center',
    marginTop: spacing.xxl,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: colors.card,
    borderRadius: 12,
    padding: spacing.lg,
    marginBottom: spacing.md,
  },
  cardUnread: {
    borderLeftWidth: 3,
    borderLeftColor: colors.primary,
  },
  icon: {
    fontSize: 24,
    marginRight: spacing.md,
  },
  cardBody: {
    flex: 1,
  },
  cardTitle: {
    ...typography.body,
  },
  cardBodyText: {
    ...typography.bodySecondary,
    marginTop: 4,
  },
  cardTime: {
    ...typography.caption,
    marginTop: 4,
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.primary,
    marginLeft: spacing.sm,
    marginTop: 6,
  },
});
