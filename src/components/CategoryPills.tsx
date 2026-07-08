import { useCallback, useRef } from 'react';
import { StyleSheet, Text, TouchableOpacity, ScrollView } from 'react-native';
import Animated, { useAnimatedStyle, withSpring } from 'react-native-reanimated';
import { Colors, Typography, Spacing, BorderRadius } from '../constants/theme';
import type { CategoryChipsProps } from '../types';

function Pill({ label, isSelected, onSelect }: { label: string; isSelected: boolean; onSelect: () => void }) {
  const scale = useRef(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: withSpring(isSelected ? 1 : 0.96, { damping: 12 }) }],
  }));

  return (
    <Animated.View style={animatedStyle}>
      <TouchableOpacity
        onPress={onSelect}
        activeOpacity={0.7}
        style={[
          styles.pill,
          isSelected ? styles.pillActive : styles.pillInactive,
        ]}
      >
        <Text style={[styles.pillText, isSelected && styles.pillTextActive]}>
          {label}
        </Text>
      </TouchableOpacity>
    </Animated.View>
  );
}

export default function CategoryPills({ categories, selected, onSelect }: CategoryChipsProps) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      {categories.map((cat) => (
        <Pill
          key={cat}
          label={cat}
          isSelected={selected === cat}
          onSelect={() => onSelect(cat)}
        />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: Spacing.sm,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
  },
  pill: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm + 2,
    borderRadius: BorderRadius.full,
  },
  pillActive: {
    backgroundColor: Colors.gold,
  },
  pillInactive: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  pillText: {
    fontSize: Typography.sizes.sm,
    fontWeight: Typography.weights.semibold,
    color: Colors.textSecondary,
    letterSpacing: Typography.letterSpacing.wide,
  },
  pillTextActive: {
    color: Colors.bg,
  },
});
