import React from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { SearchBar, MovieCard } from '../components';
import { useTrendingMovies, useTopRatedMovies } from '../hooks/useMovies';
import { SkeletonMovieCard } from '../components/SkeletonMovieCard';
import { colors, spacing, typography } from '../theme';
import { MOCK_REVIEWS } from '../constants/mockData';
import { ReviewCard } from '../components/ReviewCard';

export function HomeScreen() {
  const navigation = useNavigation<any>();
  const { data: trending, isLoading: trendingLoading } = useTrendingMovies();
  const { data: topRated, isLoading: topRatedLoading } = useTopRatedMovies();
  const latestReviews = MOCK_REVIEWS.slice(0, 3);

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <Text style={styles.title}>CritiCast</Text>
        <Text style={styles.subtitle}>Discover & Review</Text>
      </View>
      <SearchBar
        value=""
        onChangeText={() => {}}
        placeholder="Search movies..."
        onFocus={() => navigation.navigate('SearchTab')}
      />
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>📈 Trending Now</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.carousel}
        >
          {trendingLoading
            ? Array.from({ length: 4 }).map((_, i) => (
                <SkeletonMovieCard key={i} width={140} />
              ))
            : trending?.map((movie) => (
                <MovieCard
                  key={movie.id}
                  movie={movie}
                  onPress={() => navigation.navigate('MovieDetail', { movieId: movie.id })}
                  width={140}
                />
              ))}
        </ScrollView>
      </View>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>⭐ Top Rated</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.carousel}
        >
          {topRatedLoading
            ? Array.from({ length: 4 }).map((_, i) => (
                <SkeletonMovieCard key={i} width={140} />
              ))
            : topRated?.map((movie) => (
                <MovieCard
                  key={movie.id}
                  movie={movie}
                  onPress={() => navigation.navigate('MovieDetail', { movieId: movie.id })}
                  width={140}
                />
              ))}
        </ScrollView>
      </View>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Latest Reviews</Text>
        {latestReviews.map((review) => (
          <ReviewCard
            key={review.id}
            review={review}
            showMovieTitle
            onReadMore={() => {}}
          />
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
    paddingBottom: spacing.xxl,
  },
  header: {
    marginBottom: spacing.lg,
  },
  title: {
    ...typography.largeTitle,
  },
  subtitle: {
    ...typography.bodySecondary,
    marginTop: 4,
  },
  section: {
    marginTop: spacing.section,
  },
  sectionTitle: {
    ...typography.title2,
    marginBottom: spacing.md,
  },
  carousel: {
    paddingRight: spacing.lg,
  },
});
