import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { useCommunityFeed } from '../hooks/useMovies';
import { ReviewCard, SkeletonReviewCard } from '../components';
import { useUIStore } from '../store/useUIStore';
import { colors, spacing, typography } from '../theme';
import { MOCK_REVIEWS } from '../constants/mockData';

type SortOption = 'helpful' | 'recent' | 'rating';

export function CommunityScreen() {
  const [sort, setSort] = useState<SortOption>('helpful');
  const { data: reviews, isLoading } = useCommunityFeed(sort);
  const setOptimisticVote = useUIStore((s) => s.setOptimisticVote);
  const list = reviews ?? [];

  const handleUpvote = (reviewId: string) => {
    setOptimisticVote(reviewId, 1, 0);
  };
  const handleDownvote = (reviewId: string) => {
    setOptimisticVote(reviewId, 0, 1);
  };

  const renderItem = ({ item }: { item: (typeof list)[0] }) => (
    <ReviewCard
      review={item}
      showMovieTitle
      onUpvote={() => handleUpvote(item.id)}
      onDownvote={() => handleDownvote(item.id)}
      onReport={() => {}}
    />
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Community</Text>
        <Text style={styles.subtitle}>Reviews from film lovers worldwide</Text>
        <View style={styles.sortRow}>
          {(['helpful', 'recent', 'rating'] as const).map((s) => (
            <Pressable
              key={s}
              onPress={() => setSort(s)}
              style={[styles.sortBtn, sort === s && styles.sortBtnActive]}
            >
              <Text
                style={[
                  styles.sortText,
                  sort === s && styles.sortTextActive,
                ]}
              >
                {s === 'helpful' ? 'Most Helpful' : s === 'recent' ? 'Most Recent' : 'Highest Rated'}
              </Text>
            </Pressable>
          ))}
        </View>
      </View>
      {isLoading ? (
        <View style={styles.list}>
          {Array.from({ length: 5 }).map((_, i) => (
            <SkeletonReviewCard key={i} />
          ))}
        </View>
      ) : (
        <View style={styles.listWrapper}>
          <FlashList
            data={list}
            renderItem={renderItem}
            estimatedItemSize={220}
            contentContainerStyle={styles.listContent}
            keyExtractor={(item) => item.id}
          />
        </View>
      )}
      <View style={{ height: 100 }} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xl,
    paddingBottom: spacing.md,
  },
  title: {
    ...typography.largeTitle,
  },
  subtitle: {
    ...typography.bodySecondary,
    marginTop: 4,
  },
  sortRow: {
    flexDirection: 'row',
    marginTop: spacing.lg,
    gap: spacing.sm,
  },
  sortBtn: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 12,
    backgroundColor: colors.card,
  },
  sortBtnActive: {
    backgroundColor: colors.primary,
  },
  sortText: {
    ...typography.bodySecondary,
    fontSize: 13,
  },
  sortTextActive: {
    color: colors.primaryText,
    fontWeight: '600',
  },
  list: {
    paddingHorizontal: spacing.lg,
  },
  listWrapper: {
    flex: 1,
    minHeight: 400,
  },
  listContent: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xxl,
  },
});
