import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Dimensions,
} from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { Image } from 'expo-image';
import { MovieCard, RatingStars, SentimentChart, ReviewCard } from '../components';
import { useMovie, useReviews } from '../hooks/useMovies';
import { useWatchlistStore } from '../store/useWatchlistStore';
import { useUIStore } from '../store/useUIStore';
import { colors, spacing, typography } from '../theme';
import { formatReviewCount } from '../utils/format';
import { hapticLight } from '../utils/haptics';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const POSTER_WIDTH = SCREEN_WIDTH * 0.5;

export function MovieDetailScreen() {
  const route = useRoute();
  const navigation = useNavigation<any>();
  const movieId = (route.params as { movieId?: string } | undefined)?.movieId ?? '';
  const { data: movie, isLoading } = useMovie(movieId);
  const { data: reviews } = useReviews(movieId);
  const isInWatchlist = useWatchlistStore((s) => s.isInWatchlist(movieId));
  const addToWatchlist = useWatchlistStore((s) => s.addToWatchlist);
  const removeFromWatchlist = useWatchlistStore((s) => s.removeFromWatchlist);
  const setWriteReviewModal = useUIStore((s) => s.setWriteReviewModal);

  if (isLoading || !movie) {
    return (
      <View style={styles.container}>
        <Text style={styles.loading}>Loading...</Text>
      </View>
    );
  }

  const sentiment = movie.sentiment ?? {
    positive: 80,
    neutral: 12,
    negative: 8,
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.posterWrapper}>
        <Image
          source={{ uri: movie.posterUri }}
          style={styles.poster}
          contentFit="cover"
          placeholder={{ blurhash: 'L6PZfSi_.AyE_3t7t7R**0o#DgR4' }}
        />
      </View>
      <Text style={styles.title}>{movie.title}</Text>
      <Text style={styles.meta}>
        {movie.year} · {movie.genres.join(', ')} · {movie.duration}
      </Text>
      <View style={styles.ratingCard}>
        <View>
          <Text style={styles.ratingValue}>★ {movie.averageRating.toFixed(1)}</Text>
          <Text style={styles.reviewCount}>
            {formatReviewCount(movie.reviewCount)} reviews
          </Text>
        </View>
        <View>
          <RatingStars rating={Math.round(movie.averageRating)} size={20} />
          <Text style={styles.communityLabel}>Community Average</Text>
        </View>
      </View>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>About</Text>
        <Text style={styles.description}>{movie.description}</Text>
        <Text style={styles.director}>Directed by {movie.director}</Text>
        <View style={styles.castRow}>
          {movie.cast.slice(0, 3).map((c) => (
            <View key={c} style={styles.castChip}>
              <Text style={styles.castText}>{c}</Text>
            </View>
          ))}
        </View>
      </View>
      {movie.sentiment && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Review Sentiment</Text>
          <SentimentChart
            positive={sentiment.positive}
            neutral={sentiment.neutral}
            negative={sentiment.negative}
          />
        </View>
      )}
      <Pressable
        style={({ pressed }) => [
          styles.writeReviewBtn,
          pressed && styles.writeReviewBtnPressed,
        ]}
        onPress={() => {
          hapticLight();
          setWriteReviewModal(true, movieId);
          navigation.navigate('WriteReview', { movieId });
        }}
      >
        <Text style={styles.writeReviewBtnText}>✏️ Write a Review</Text>
      </Pressable>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>
          Reviews ({reviews?.length ?? 0})
        </Text>
        {reviews?.map((r) => (
          <ReviewCard key={r.id} review={r} showMovieTitle={false} />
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
    paddingBottom: spacing.xxl,
  },
  loading: {
    ...typography.body,
    textAlign: 'center',
    marginTop: spacing.xxl,
  },
  posterWrapper: {
    alignSelf: 'center',
    marginVertical: spacing.lg,
    borderRadius: 16,
    overflow: 'hidden',
  },
  poster: {
    width: POSTER_WIDTH,
    aspectRatio: 2 / 3,
    borderRadius: 16,
    backgroundColor: colors.card,
  },
  title: {
    ...typography.largeTitle,
    marginBottom: 4,
  },
  meta: {
    ...typography.bodySecondary,
    marginBottom: spacing.lg,
  },
  ratingCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.card,
    padding: spacing.lg,
    borderRadius: 12,
    marginBottom: spacing.xl,
  },
  ratingValue: {
    ...typography.title1,
    color: colors.rating,
  },
  reviewCount: {
    ...typography.bodySecondary,
    marginTop: 4,
  },
  communityLabel: {
    ...typography.caption,
    marginTop: 4,
  },
  section: {
    marginBottom: spacing.xl,
  },
  sectionTitle: {
    ...typography.title2,
    marginBottom: spacing.md,
  },
  description: {
    ...typography.body,
    marginBottom: spacing.sm,
  },
  director: {
    ...typography.bodySecondary,
    marginBottom: spacing.md,
  },
  castRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  castChip: {
    backgroundColor: colors.card,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 20,
  },
  castText: {
    ...typography.bodySecondary,
  },
  writeReviewBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
    paddingVertical: spacing.lg,
    borderRadius: 12,
    marginBottom: spacing.xl,
    gap: spacing.sm,
  },
  writeReviewBtnPressed: {
    opacity: 0.9,
  },
  writeReviewBtnText: {
    ...typography.button,
  },
});
