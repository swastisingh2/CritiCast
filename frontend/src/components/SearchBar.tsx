import React from 'react';
import {
  View,
  TextInput,
  StyleSheet,
  Text,
  ViewStyle,
  KeyboardTypeOptions,
} from 'react-native';
import { colors, spacing, borderRadius, typography } from '../theme';

interface SearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  style?: ViewStyle;
  autoFocus?: boolean;
  onFocus?: () => void;
}

export function SearchBar({
  value,
  onChangeText,
  placeholder = 'Search movies, actors...',
  style,
  autoFocus,
  onFocus,
}: SearchBarProps) {
  return (
    <View style={[styles.container, style]}>
      <Text style={styles.icon}>🔍</Text>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.secondaryText}
        style={styles.input}
        autoFocus={autoFocus}
        onFocus={onFocus}
        autoCapitalize="none"
        autoCorrect={false}
        accessibilityLabel="Search"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: borderRadius.lg,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    gap: spacing.sm,
  },
  icon: {
    fontSize: 18,
  },
  input: {
    flex: 1,
    ...typography.body,
    color: colors.primaryText,
    paddingVertical: 0,
  },
});
