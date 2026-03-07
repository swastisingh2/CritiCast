import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { SearchBar, MovieCard } from '../components';
import { useSearch } from '../hooks/useMovies';
import { SkeletonMovieCard } from '../components/SkeletonMovieCard';
import { colors, spacing, typography } from '../theme';
import { MOCK_GENRES } from '../constants/mockData';

export function SearchScreen() {
  const navigation = useNavigation<any>();
  const [query, setQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState<string | undefined>();
  const { data: results, isLoading } = useSearch(query || ' ', selectedGenre);

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.title}>Search</Text>
      <SearchBar
        value={query}
        onChangeText={setQuery}
        placeholder="Search movies, actors..."
        autoFocus
      />
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.genreScroll}
        contentContainerStyle={styles.genreRow}
      >
        {MOCK_GENRES.map((g) => (
          <Pressable
            key={g}
            onPress={() => setSelectedGenre(selectedGenre === g ? undefined : g)}
            style={[
              styles.genreChip,
              selectedGenre === g && styles.genreChipActive,
            ]}
          >
            <Text
              style={[
                styles.genreText,
                selectedGenre === g && styles.genreTextActive,
              ]}
            >
              {g}
            </Text>
          </Pressable>
        ))}
      </ScrollView>
      <View style={styles.results}>
        {query.length < 1 ? (
          <Text style={styles.hint}>Type to search movies</Text>
        ) : isLoading ? (
          Array.from({ length: 4 }).map((_, i) => (
            <SkeletonMovieCard key={i} width={160} />
          ))
        ) : results?.length === 0 ? (
          <Text style={styles.hint}>No results found</Text>
        ) : (
          results?.map((movie) => (
            <Pressable
              key={movie.id}
              style={styles.resultRow}
              onPress={() => navigation.navigate('MovieDetail', { movieId: movie.id })}
            >
              <MovieCard movie={movie} width={100} />
              <View style={styles.resultInfo}>
                <Text style={styles.resultTitle}>{movie.title}</Text>
                <Text style={styles.resultMeta}>
                  {movie.year} · {movie.genres[0]}
                </Text>
                <Text style={styles.resultRating}>
                  ★ {movie.averageRating.toFixed(1)} ({movie.reviewCount.toLocaleString()})
                </Text>
              </View>
            </Pressable>
          ))
        )}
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
  title: {
    ...typography.largeTitle,
    marginBottom: spacing.lg,
  },
  genreScroll: {
    marginTop: spacing.lg,
    maxHeight: 44,
  },
  genreRow: {
    gap: spacing.sm,
    paddingRight: spacing.lg,
  },
  genreChip: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: 20,
    backgroundColor: colors.card,
  },
  genreChipActive: {
    backgroundColor: colors.primary,
  },
  genreText: {
    ...typography.body,
    color: colors.secondaryText,
  },
  genreTextActive: {
    color: colors.primaryText,
  },
  results: {
    marginTop: spacing.xl,
  },
  hint: {
    ...typography.bodySecondary,
    textAlign: 'center',
    marginTop: spacing.xxl,
  },
  resultRow: {
    flexDirection: 'row',
    marginBottom: spacing.lg,
    alignItems: 'center',
  },
  resultInfo: {
    flex: 1,
    marginLeft: spacing.md,
  },
  resultTitle: {
    ...typography.title3,
  },
  resultMeta: {
    ...typography.bodySecondary,
    marginTop: 4,
  },
  resultRating: {
    ...typography.bodySecondary,
    marginTop: 4,
    color: colors.rating,
  },
});
