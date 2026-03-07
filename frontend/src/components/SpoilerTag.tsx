import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { colors, spacing, borderRadius, typography } from '../theme';

interface SpoilerTagProps {
  onReveal?: () => void;
  revealed?: boolean;
  text?: string;
}

export function SpoilerTag({
  onReveal,
  revealed = false,
  text = 'Contains spoilers – Tap to reveal',
}: SpoilerTagProps) {
  return (
    <Pressable
      onPress={onReveal}
      style={styles.container}
      accessibilityLabel={revealed ? 'Spoiler content' : 'Tap to reveal spoilers'}
    >
      {!revealed ? (
        <>
          <Text style={styles.icon}>⚠️</Text>
          <Text style={styles.label}>{text}</Text>
        </>
      ) : (
        <Text style={styles.revealedText}>{text}</Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.spoilerBg,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    borderRadius: borderRadius.md,
    gap: spacing.sm,
  },
  icon: {
    fontSize: 16,
  },
  label: {
    ...typography.bodySecondary,
    flex: 1,
  },
  revealedText: {
    ...typography.body,
    flex: 1,
  },
});
