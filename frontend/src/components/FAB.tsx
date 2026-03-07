import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { colors, borderRadius } from '../theme';
import { hapticLight } from '../utils/haptics';

interface FABProps {
  onPress: () => void;
}

export function FAB({ onPress }: FABProps) {
  return (
    <Pressable
      onPress={() => {
        hapticLight();
        onPress();
      }}
      style={({ pressed }) => [styles.fab, pressed && styles.fabPressed]}
      accessibilityLabel="Add or write review"
    >
      <View style={styles.plus}>
        <View style={styles.plusH} />
        <View style={styles.plusV} />
      </View>
    </Pressable>
  );
}

const SIZE = 56;
const styles = StyleSheet.create({
  fab: {
    position: 'absolute',
    bottom: 80,
    alignSelf: 'center',
    width: SIZE,
    height: SIZE,
    borderRadius: SIZE / 2,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  fabPressed: {
    opacity: 0.9,
  },
  plus: {
    width: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  plusH: {
    position: 'absolute',
    width: 14,
    height: 2,
    backgroundColor: colors.primaryText,
    borderRadius: 1,
  },
  plusV: {
    position: 'absolute',
    width: 2,
    height: 14,
    backgroundColor: colors.primaryText,
    borderRadius: 1,
  },
});
