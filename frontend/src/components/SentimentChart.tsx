import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, spacing, borderRadius, typography } from '../theme';

interface SentimentChartProps {
  positive: number;
  neutral: number;
  negative: number;
}

export function SentimentChart({ positive, neutral, negative }: SentimentChartProps) {
  const total = positive + neutral + negative || 1;
  const p = (positive / total) * 100;
  const n = (neutral / total) * 100;
  const neg = (negative / total) * 100;
  return (
    <View style={styles.container}>
      <View style={styles.bar}>
        <View style={[styles.segment, styles.positive, { flex: p }]} />
        <View style={[styles.segment, styles.neutral, { flex: n }]} />
        <View style={[styles.segment, styles.negative, { flex: neg }]} />
      </View>
      <View style={styles.labels}>
        <View style={styles.labelRow}>
          <View style={[styles.dot, styles.positive]} />
          <Text style={styles.labelText}>{positive}% Positive</Text>
        </View>
        <View style={styles.labelRow}>
          <View style={[styles.dot, styles.neutral]} />
          <Text style={styles.labelText}>{neutral}% Neutral</Text>
        </View>
        <View style={styles.labelRow}>
          <View style={[styles.dot, styles.negative]} />
          <Text style={styles.labelText}>{negative}% Negative</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: spacing.sm,
  },
  bar: {
    flexDirection: 'row',
    height: 8,
    borderRadius: borderRadius.full,
    overflow: 'hidden',
    backgroundColor: colors.border,
  },
  segment: {
    minWidth: 4,
  },
  positive: { backgroundColor: colors.positive },
  neutral: { backgroundColor: colors.neutral },
  negative: { backgroundColor: colors.negative },
  labels: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: spacing.sm,
    gap: spacing.md,
  },
  label: {
    ...typography.bodySecondary,
    flexDirection: 'row',
    alignItems: 'center',
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  labelText: {
    ...typography.bodySecondary,
    marginLeft: 4,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 4,
  },
});
