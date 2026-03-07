import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Image } from 'expo-image';
import { colors, spacing, borderRadius, typography } from '../theme';
import { formatReviewCount } from '../utils/format';
import type { Movie } from '../constants/types';
import { POSTER_ASPECT } from '../constants';

interface MovieCardProps {
  movie: Movie;
  onPress?: () => void;
  width?: number;
}

export function MovieCard({ movie, onPress, width = 140 }: MovieCardProps) {
  const height = width / POSTER_ASPECT;
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.wrapper, { width }, pressed && styles.pressed]}
      accessibilityRole="button"
      accessibilityLabel={`${movie.title}, ${movie.year}`}
    >
      <Image
        source={{ uri: movie.posterUri }}
        style={[styles.poster, { width, height }]}
        contentFit="cover"
        placeholder={{ blurhash: 'L6PZfSi_.AyE_3t7t7R**0o#DgR4' }}
      />
      <View style={styles.info}>
        <Text style={styles.rating} numberOfLines={1}>
          ★ {movie.averageRating.toFixed(1)}
        </Text>
        <Text style={styles.title} numberOfLines={2}>
          {movie.title}
        </Text>
        <Text style={styles.year}>{movie.year}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginRight: spacing.md,
  },
  pressed: {
    opacity: 0.9,
  },
  poster: {
    borderRadius: borderRadius.md,
    backgroundColor: colors.card,
  },
  info: {
    marginTop: spacing.sm,
    paddingHorizontal: 2,
  },
  rating: {
    ...typography.bodySecondary,
    color: colors.rating,
    marginBottom: 2,
  },
  title: {
    ...typography.title3,
    color: colors.primaryText,
  },
  year: {
    ...typography.caption,
    marginTop: 2,
  },
});
