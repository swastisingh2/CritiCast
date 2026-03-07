import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { colors, spacing, typography } from '../theme';
import { hapticLight } from '../utils/haptics';

interface VoteButtonsProps {
  upvotes: number;
  downvotes: number;
  onUpvote?: () => void;
  onDownvote?: () => void;
}

export function VoteButtons({
  upvotes,
  downvotes,
  onUpvote,
  onDownvote,
}: VoteButtonsProps) {
  return (
    <View style={styles.row}>
      <Pressable
        onPress={() => {
          hapticLight();
          onUpvote?.();
        }}
        style={styles.button}
        accessibilityLabel={`${upvotes} upvotes`}
      >
        <Text style={styles.icon}>👍</Text>
        <Text style={styles.count}>{upvotes}</Text>
      </Pressable>
      <Pressable
        onPress={() => {
          hapticLight();
          onDownvote?.();
        }}
        style={styles.button}
        accessibilityLabel={`${downvotes} downvotes`}
      >
        <Text style={styles.icon}>👎</Text>
        <Text style={styles.count}>{downvotes}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.lg,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  icon: {
    fontSize: 16,
  },
  count: {
    ...typography.caption,
    color: colors.secondaryText,
  },
});
