import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { useOnboardingStore } from '../store/useOnboardingStore';
import { MOCK_GENRES, MOCK_MOVIES } from '../constants/mockData';
import { MovieCard } from '../components';
import { colors, spacing, typography } from '../theme';

export function OnboardingScreen() {
  const {
    selectedGenres,
    toggleGenre,
    favoriteMovieIds,
    toggleFavoriteMovie,
    setHasCompletedOnboarding,
  } = useOnboardingStore();

  const handleFinish = () => {
    setHasCompletedOnboarding(true);
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      <Text style={styles.title}>Welcome to CritiCast</Text>
      <Text style={styles.subtitle}>
        Pick your favorite genres and a few movies you love to personalize your
        feed.
      </Text>
      <Text style={styles.sectionLabel}>Favorite genres</Text>
      <View style={styles.chipRow}>
        {MOCK_GENRES.map((g) => (
          <Pressable
            key={g}
            onPress={() => toggleGenre(g)}
            style={[
              styles.chip,
              selectedGenres.includes(g) && styles.chipActive,
            ]}
          >
            <Text
              style={[
                styles.chipText,
                selectedGenres.includes(g) && styles.chipTextActive,
              ]}
            >
              {g}
            </Text>
          </Pressable>
        ))}
      </View>
      <Text style={styles.sectionLabel}>Movies you love</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.movieRow}
      >
        {MOCK_MOVIES.slice(0, 6).map((m) => (
          <Pressable
            key={m.id}
            onPress={() => toggleFavoriteMovie(m.id)}
            style={[
              styles.movieWrap,
              favoriteMovieIds.includes(m.id) && styles.movieWrapSelected,
            ]}
          >
            <MovieCard movie={m} width={100} />
            {favoriteMovieIds.includes(m.id) && (
              <View style={styles.check}>
                <Text style={styles.checkText}>✓</Text>
              </View>
            )}
          </Pressable>
        ))}
      </ScrollView>
      <Pressable
        onPress={handleFinish}
        style={({ pressed }) => [
          styles.finishBtn,
          pressed && styles.finishBtnPressed,
        ]}
      >
        <Text style={styles.finishBtnText}>Get Started</Text>
      </Pressable>
      <View style={{ height: 60 }} />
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
    paddingTop: spacing.section,
  },
  title: {
    ...typography.largeTitle,
    marginBottom: spacing.sm,
  },
  subtitle: {
    ...typography.bodySecondary,
    marginBottom: spacing.xl,
  },
  sectionLabel: {
    ...typography.title3,
    marginBottom: spacing.md,
    marginTop: spacing.xl,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  chip: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: 20,
    backgroundColor: colors.card,
  },
  chipActive: {
    backgroundColor: colors.primary,
  },
  chipText: {
    ...typography.body,
    color: colors.secondaryText,
  },
  chipTextActive: {
    color: colors.primaryText,
  },
  movieRow: {
    paddingVertical: spacing.md,
    gap: spacing.md,
    paddingRight: spacing.lg,
  },
  movieWrap: {
    position: 'relative',
  },
  movieWrapSelected: {
    opacity: 1,
  },
  check: {
    position: 'absolute',
    top: 4,
    right: 4,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkText: {
    color: colors.primaryText,
    fontWeight: '700',
    fontSize: 14,
  },
  finishBtn: {
    backgroundColor: colors.primary,
    paddingVertical: spacing.lg,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: spacing.section,
  },
  finishBtnPressed: {
    opacity: 0.9,
  },
  finishBtnText: {
    ...typography.button,
  },
});
