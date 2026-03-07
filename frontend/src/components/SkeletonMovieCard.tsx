import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated } from 'react-native';
import { colors, spacing, borderRadius } from '../theme';
import { POSTER_ASPECT } from '../constants';

interface SkeletonMovieCardProps {
  width?: number;
}

export function SkeletonMovieCard({ width = 140 }: SkeletonMovieCardProps) {
  const height = width / POSTER_ASPECT;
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
    <View style={[styles.wrapper, { width }]}>
      <Animated.View style={[styles.poster, { width, height, opacity }]} />
      <Animated.View style={[styles.line, { width: width * 0.6, opacity }]} />
      <Animated.View style={[styles.lineShort, { width: width * 0.4, opacity }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginRight: spacing.md,
  },
  poster: {
    borderRadius: borderRadius.md,
    backgroundColor: colors.card,
  },
  line: {
    height: 12,
    borderRadius: 4,
    backgroundColor: colors.card,
    marginTop: spacing.sm,
  },
  lineShort: {
    height: 10,
    borderRadius: 4,
    backgroundColor: colors.card,
    marginTop: spacing.xs,
  },
});
