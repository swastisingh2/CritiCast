import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { MovieCard } from '../components';
import { useWatchlist } from '../hooks/useMovies';
import { colors, spacing, typography } from '../theme';

export function WatchlistScreen() {
  const navigation = useNavigation<any>();
  const watchlist = useWatchlist();

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      {watchlist.length === 0 ? (
        <Text style={styles.empty}>
          Your watchlist is empty. Add movies from their detail pages.
        </Text>
      ) : (
        <View style={styles.grid}>
          {watchlist.map((movie) => (
            <View key={movie.id} style={styles.gridItem}>
              <MovieCard
                movie={movie}
                width={160}
                onPress={() =>
                  navigation.navigate('MovieDetail', { movieId: movie.id })
                }
              />
            </View>
          ))}
        </View>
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
    paddingTop: spacing.lg,
  },
  empty: {
    ...typography.bodySecondary,
    textAlign: 'center',
    marginTop: spacing.section,
    paddingHorizontal: spacing.xl,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -spacing.sm,
  },
  gridItem: {
    width: '50%',
    padding: spacing.sm,
    marginBottom: spacing.md,
  },
});
