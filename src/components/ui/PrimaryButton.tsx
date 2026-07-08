import { useCallback } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { Colors, Typography, Spacing, BorderRadius } from '../../constants/theme';
import type { PrimaryButtonProps } from '../../types';

export default function PrimaryButton({
  title, onPress, loading, disabled, variant = 'primary', fullWidth = true, style,
}: PrimaryButtonProps) {
  const isDisabled = disabled || loading;

  const getBg = () => {
    if (isDisabled) return Colors.surface;
    switch (variant) {
      case 'primary': return Colors.gold;
      case 'secondary': return Colors.surface;
      case 'ghost': return 'transparent';
      case 'danger': return Colors.error;
      default: return Colors.gold;
    }
  };

  const getTextColor = () => {
    if (isDisabled) return Colors.textMuted;
    switch (variant) {
      case 'primary': return Colors.bg;
      case 'secondary': return Colors.text;
      case 'ghost': return Colors.gold;
      case 'danger': return Colors.text;
      default: return Colors.bg;
    }
  };

  return (
    <Pressable
      onPress={onPress}
      disabled={isDisabled}
      style={({ pressed }) => [
        styles.base,
        fullWidth && styles.fullWidth,
        { backgroundColor: getBg() },
        variant === 'ghost' && styles.ghost,
        variant === 'secondary' && { borderWidth: 1, borderColor: Colors.border },
        pressed && !isDisabled && { opacity: 0.8 },
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={getTextColor()} size="small" />
      ) : (
        <Text style={[styles.text, { color: getTextColor() }]}>{title}</Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    paddingVertical: 16,
    paddingHorizontal: Spacing.lg,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    height: 52,
  },
  fullWidth: {
    width: '100%',
  },
  ghost: {
    borderWidth: 1,
    borderColor: Colors.gold,
  },
  text: {
    fontSize: Typography.sizes.md,
    fontWeight: Typography.weights.bold,
    letterSpacing: 0.3,
  },
});
