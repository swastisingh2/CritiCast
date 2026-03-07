import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { RatingStars } from './RatingStars';
import { UserAvatar } from './UserAvatar';
import { VoteButtons } from './VoteButtons';
import { SpoilerTag } from './SpoilerTag';
import { colors, spacing, borderRadius, typography } from '../theme';
import type { Review } from '../constants/types';
import { useUIStore } from '../store/useUIStore';
import { hapticLight } from '../utils/haptics';

const MAX_PREVIEW_LINES = 3;

interface ReviewCardProps {
  review: Review;
  onReadMore?: () => void;
  onUpvote?: () => void;
  onDownvote?: () => void;
  onReport?: () => void;
  showMovieTitle?: boolean;
}

export function ReviewCard({
  review,
  onReadMore,
  onUpvote,
  onDownvote,
  onReport,
  showMovieTitle = true,
}: ReviewCardProps) {
  const [spoilerRevealed, setSpoilerRevealed] = useState(false);
  const optimisticVotes = useUIStore((s) => s.optimisticVotes[review.id]);
  const upvotes = review.upvotes + (optimisticVotes?.up ?? 0);
  const downvotes = review.downvotes + (optimisticVotes?.down ?? 0);

  const isLong = review.text.length > 180;
  const preview = isLong ? review.text.slice(0, 180) + '...' : review.text;

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <UserAvatar uri={review.avatarUri} name={review.username} size={40} />
        <View style={styles.meta}>
          <Text style={styles.username}>{review.username}</Text>
          {showMovieTitle && review.movieTitle && (
            <Text style={styles.movieTitle}>on {review.movieTitle}</Text>
          )}
        </View>
        {onReport && (
          <Pressable onPress={onReport} style={styles.reportBtn} accessibilityLabel="Report">
            <Text style={styles.reportIcon}>⏏</Text>
          </Pressable>
        )}
      </View>
      <View style={styles.ratingRow}>
        <RatingStars rating={review.rating} size={14} />
        <Text style={styles.date}>{review.createdAt}</Text>
      </View>
      {review.containsSpoilers && !spoilerRevealed ? (
        <SpoilerTag
          onReveal={() => {
            hapticLight();
            setSpoilerRevealed(true);
          }}
          revealed={spoilerRevealed}
          text="Contains spoilers – Tap to reveal"
        />
      ) : (
        <>
          <Text style={styles.body} numberOfLines={isLong ? MAX_PREVIEW_LINES : undefined}>
            {review.containsSpoilers && spoilerRevealed ? review.text : preview}
          </Text>
          {isLong && (
            <Pressable
              onPress={() => {
                hapticLight();
                onReadMore?.();
              }}
              style={styles.readMore}
            >
              <Text style={styles.readMoreText}>Read more</Text>
              <Text style={styles.readMoreText}> ▼</Text>
            </Pressable>
          )}
        </>
      )}
      <View style={styles.footer}>
        <VoteButtons
          upvotes={upvotes}
          downvotes={downvotes}
          onUpvote={onUpvote}
          onDownvote={onDownvote}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    marginBottom: spacing.md,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  meta: {
    flex: 1,
    marginLeft: spacing.md,
  },
  username: {
    ...typography.title3,
    color: colors.primaryText,
  },
  movieTitle: {
    ...typography.bodySecondary,
    marginTop: 2,
  },
  reportBtn: {
    padding: spacing.sm,
  },
  reportIcon: {
    fontSize: 16,
    color: colors.secondaryText,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  date: {
    ...typography.caption,
  },
  body: {
    ...typography.body,
    marginBottom: spacing.xs,
  },
  readMore: {
    flexDirection: 'row',
    marginTop: spacing.xs,
  },
  readMoreText: {
    ...typography.body,
    color: colors.primary,
    fontWeight: '600',
  },
  footer: {
    marginTop: spacing.md,
    paddingTop: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
});
