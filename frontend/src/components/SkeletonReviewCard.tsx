import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated } from 'react-native';
import { colors, spacing, borderRadius } from '../theme';

export function SkeletonReviewCard() {
  const opacity = useRef(new Animated.Value(0.3)).current;
  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, { toValue: 0.6, useNativeDriver: true, duration: 600 }),
        Animated.timing(opacity, { toValue: 0.3, useNativeDriver: true, duration: 600 }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [opacity]);
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Animated.View style={[styles.avatar, { opacity }]} />
        <View style={styles.meta}>
          <Animated.View style={[styles.line, { width: 120, opacity }]} />
          <Animated.View style={[styles.lineShort, { width: 80, opacity }]} />
        </View>
      </View>
      <Animated.View style={[styles.line, { width: '100%', opacity }]} />
      <Animated.View style={[styles.line, { width: '90%', opacity }]} />
      <Animated.View style={[styles.lineShort, { width: '60%', opacity }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    marginBottom: spacing.md,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.border,
  },
  meta: {
    marginLeft: spacing.md,
  },
  line: {
    height: 14,
    borderRadius: 4,
    backgroundColor: colors.border,
    marginBottom: spacing.sm,
  },
  lineShort: {
    height: 12,
    borderRadius: 4,
    backgroundColor: colors.border,
  },
});
