import React from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { UserAvatar, MovieCard, ReviewCard } from '../components';
import { getCurrentUser } from '../services/api';
import { useWatchlist } from '../hooks/useMovies';
import { MOCK_REVIEWS } from '../constants/mockData';
import { colors, spacing, typography } from '../theme';

export function ProfileScreen() {
  const navigation = useNavigation<any>();
  const user = getCurrentUser();
  const watchlist = useWatchlist();
  const myReviews = MOCK_REVIEWS.filter((r) => r.userId === user.id).slice(0, 2);
  if (!myReviews.length) {
    myReviews.push(MOCK_REVIEWS[0]); // placeholder
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      <View style={styles.header}>
        <Text style={styles.title}>Profile</Text>
        <Pressable accessibilityLabel="Settings">
          <Text style={styles.settingsIcon}>⚙️</Text>
        </Pressable>
      </View>
      <View style={styles.userRow}>
        <UserAvatar uri={user.avatarUri} name={user.username} size={64} />
        <View style={styles.userInfo}>
          <Text style={styles.username}>{user.username}</Text>
          {user.bio && (
            <Text style={styles.bio}>{user.bio}</Text>
          )}
        </View>
      </View>
      <View style={styles.statsRow}>
        <View style={styles.statCard}>
          <Text style={styles.statIcon}>💬</Text>
          <Text style={styles.statValue}>{user.reviewCount}</Text>
          <Text style={styles.statLabel}>Reviews</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statIcon}>👍</Text>
          <Text style={styles.statValue}>
            {user.helpfulCount >= 1000
              ? `${(user.helpfulCount / 1000).toFixed(1)}K`
              : user.helpfulCount}
          </Text>
          <Text style={styles.statLabel}>Helpful</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statIcon}>🏅</Text>
          <Text style={styles.statValue}>{user.badgeCount}</Text>
          <Text style={styles.statLabel}>Badges</Text>
        </View>
      </View>
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>🔖 Watchlist</Text>
          <Pressable onPress={() => navigation.navigate('Watchlist')}>
            <Text style={styles.seeAll}>See all &gt;</Text>
          </Pressable>
        </View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.watchlistScroll}
        >
          {watchlist.length === 0 ? (
            <Text style={styles.empty}>No movies in watchlist</Text>
          ) : (
            watchlist.slice(0, 5).map((m) => (
              <MovieCard
                key={m.id}
                movie={m}
                width={100}
                onPress={() =>
                  navigation.navigate('MovieDetail', { movieId: m.id })
                }
              />
            ))
          )}
        </ScrollView>
      </View>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>My Reviews</Text>
        {myReviews.map((r) => (
          <ReviewCard key={r.id} review={r} showMovieTitle />
        ))}
      </View>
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
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  title: {
    ...typography.largeTitle,
  },
  settingsIcon: {
    fontSize: 24,
  },
  userRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  userInfo: {
    marginLeft: spacing.lg,
  },
  username: {
    ...typography.title1,
  },
  bio: {
    ...typography.bodySecondary,
    marginTop: 4,
  },
  statsRow: {
    flexDirection: 'row',
    gap: spacing.md,
    marginBottom: spacing.section,
  },
  statCard: {
    flex: 1,
    backgroundColor: colors.card,
    borderRadius: 12,
    padding: spacing.md,
    alignItems: 'center',
  },
  statIcon: {
    fontSize: 20,
    marginBottom: 4,
  },
  statValue: {
    ...typography.title2,
  },
  statLabel: {
    ...typography.caption,
    marginTop: 2,
  },
  section: {
    marginBottom: spacing.section,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  sectionTitle: {
    ...typography.title2,
    marginBottom: spacing.md,
  },
  seeAll: {
    ...typography.body,
    color: colors.primary,
    fontWeight: '600',
  },
  watchlistScroll: {
    paddingBottom: spacing.md,
  },
  empty: {
    ...typography.bodySecondary,
    paddingVertical: spacing.lg,
  },
});
