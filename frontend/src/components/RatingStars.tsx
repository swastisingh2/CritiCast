import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, typography, spacing } from '../theme';

interface RatingStarsProps {
  rating: number;
  maxStars?: number;
  size?: number;
  showValue?: boolean;
}

export function RatingStars({
  rating,
  maxStars = 5,
  size = 18,
  showValue = false,
}: RatingStarsProps) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5 ? 1 : 0;
  const empty = maxStars - full - half;
  return (
    <View style={styles.row}>
      {Array.from({ length: full }, (_, i) => (
        <Text key={`f-${i}`} style={[styles.star, { fontSize: size }]}>
          ★
        </Text>
      ))}
      {half ? (
        <Text style={[styles.starHalf, { fontSize: size }]}>★</Text>
      ) : null}
      {Array.from({ length: empty }, (_, i) => (
        <Text key={`e-${i}`} style={[styles.starEmpty, { fontSize: size }]}>
          ★
        </Text>
      ))}
      {showValue && (
        <Text style={[styles.value, { fontSize: size * 0.85 }]}>
          {' '}{rating.toFixed(1)}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  star: {
    color: colors.rating,
  },
  starHalf: {
    color: colors.rating,
    opacity: 0.8,
  },
  starEmpty: {
    color: colors.secondaryText,
    opacity: 0.5,
  },
  value: {
    ...typography.bodySecondary,
    color: colors.primaryText,
    marginLeft: 4,
  },
});
