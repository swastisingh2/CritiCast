import React from 'react';
import { View, Text, TextInput, StyleSheet, Switch, Pressable } from 'react-native';
import { RatingStars } from './RatingStars';
import { colors, spacing, borderRadius, typography } from '../theme';

interface ReviewInputProps {
  rating: number;
  onRatingChange: (rating: number) => void;
  text: string;
  onTextChange: (text: string) => void;
  spoilers: boolean;
  onSpoilersChange: (value: boolean) => void;
  onSubmit: () => void;
  submitLabel?: string;
  warning?: string;
}

export function ReviewInput({
  rating,
  onRatingChange,
  text,
  onTextChange,
  spoilers,
  onSpoilersChange,
  onSubmit,
  submitLabel = 'Submit Review',
  warning,
}: ReviewInputProps) {
  const stars = [1, 2, 3, 4, 5];
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Your Rating</Text>
      <View style={styles.starRow}>
        {stars.map((s) => (
          <Pressable
            key={s}
            onPress={() => onRatingChange(s)}
            style={styles.starButton}
            accessibilityLabel={`Rate ${s} stars`}
          >
            <Text style={[styles.star, s <= rating && styles.starFilled]}>★</Text>
          </Pressable>
        ))}
      </View>
      <Text style={styles.label}>Your Review</Text>
      <TextInput
        value={text}
        onChangeText={onTextChange}
        placeholder="Share your thoughts about this movie..."
        placeholderTextColor={colors.placeholder}
        style={styles.input}
        multiline
        numberOfLines={4}
        textAlignVertical="top"
      />
      {warning ? <Text style={styles.warning}>{warning}</Text> : null}
      <View style={styles.spoilerRow}>
        <Text style={styles.spoilerLabel}>Contains spoilers</Text>
        <Switch
          value={spoilers}
          onValueChange={onSpoilersChange}
          trackColor={{ false: colors.border, true: colors.primaryMuted }}
          thumbColor={spoilers ? colors.primary : colors.secondaryText}
        />
      </View>
      <Pressable
        onPress={onSubmit}
        style={({ pressed }) => [styles.submit, pressed && styles.submitPressed]}
      >
        <Text style={styles.submitText}>{submitLabel}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: spacing.lg,
  },
  label: {
    ...typography.title3,
    marginBottom: spacing.sm,
  },
  starRow: {
    flexDirection: 'row',
    marginBottom: spacing.xl,
    gap: spacing.sm,
  },
  starButton: {
    padding: spacing.xs,
  },
  star: {
    fontSize: 32,
    color: colors.secondaryText,
  },
  starFilled: {
    color: colors.rating,
  },
  input: {
    ...typography.body,
    backgroundColor: colors.card,
    borderRadius: borderRadius.md,
    padding: spacing.lg,
    minHeight: 120,
    marginBottom: spacing.md,
  },
  warning: {
    ...typography.caption,
    color: colors.negative,
    marginBottom: spacing.sm,
  },
  spoilerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.card,
    padding: spacing.lg,
    borderRadius: borderRadius.md,
    marginBottom: spacing.xl,
  },
  spoilerLabel: {
    ...typography.body,
  },
  submit: {
    backgroundColor: colors.primary,
    paddingVertical: spacing.lg,
    borderRadius: borderRadius.md,
    alignItems: 'center',
  },
  submitPressed: {
    opacity: 0.9,
  },
  submitText: {
    ...typography.button,
  },
});
