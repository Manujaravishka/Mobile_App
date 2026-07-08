import { useEffect } from 'react';
import { StyleSheet, View, Dimensions } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import { Colors, Spacing, BorderRadius } from '../constants/theme';
import type { SkeletonBlockProps } from '../types';

const SCREEN_WIDTH = Dimensions.get('window').width;

function SkeletonBlock({ width, height, borderRadius, style }: SkeletonBlockProps) {
  const opacity = useSharedValue(0.3);

  useEffect(() => {
    opacity.value = withRepeat(
      withTiming(1, { duration: 1000, easing: Easing.ease }),
      -1,
      true
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  return (
    <Animated.View
      style={[
        {
          width: width || '100%',
          height: height || 20,
          borderRadius: borderRadius || BorderRadius.sm,
          backgroundColor: Colors.skeleton ?? Colors.border,
        },
        animatedStyle,
        style,
      ]}
    />
  );
}

export function BookCardSkeleton() {
  const cardWidth = (SCREEN_WIDTH - Spacing.md * 2 - Spacing.sm) / 2;

  return (
    <View style={[styles.cardSkeleton, { width: cardWidth }]}>
      <SkeletonBlock
        width={cardWidth}
        height={180}
        borderRadius={BorderRadius.lg}
        style={{ borderBottomLeftRadius: 0, borderBottomRightRadius: 0 }}
      />
      <View style={styles.cardContent}>
        <SkeletonBlock width={60} height={14} borderRadius={BorderRadius.sm} />
        <View style={{ height: 6 }} />
        <SkeletonBlock width={cardWidth - 24} height={16} borderRadius={BorderRadius.sm} />
        <View style={{ height: 4 }} />
        <SkeletonBlock width={80} height={12} borderRadius={BorderRadius.sm} />
      </View>
    </View>
  );
}

export function HomeScreenSkeleton() {
  return (
    <View style={styles.container}>
      <SkeletonBlock width={180} height={36} borderRadius={BorderRadius.md} />
      <View style={{ height: 8 }} />
      <SkeletonBlock width={140} height={18} borderRadius={BorderRadius.sm} />
      <View style={{ height: Spacing.lg }} />
      <SkeletonBlock width="100%" height={52} borderRadius={BorderRadius.xl} />
      <View style={{ height: Spacing.md }} />
      <View style={styles.chipRow}>
        {[1, 2, 3, 4].map((i) => (
          <SkeletonBlock key={i} width={80} height={34} borderRadius={BorderRadius.full} />
        ))}
      </View>
      <View style={{ height: Spacing.md }} />
      <View style={styles.grid}>
        {[1, 2, 3, 4].map((i) => (
          <BookCardSkeleton key={i} />
        ))}
      </View>
    </View>
  );
}

export function DetailsScreenSkeleton() {
  return (
    <View style={styles.container}>
      <SkeletonBlock width="100%" height={280} borderRadius={0} />
      <View style={{ padding: Spacing.lg }}>
        <SkeletonBlock width={250} height={28} borderRadius={BorderRadius.sm} />
        <View style={{ height: 8 }} />
        <SkeletonBlock width={150} height={18} borderRadius={BorderRadius.sm} />
        <View style={{ height: Spacing.lg }} />
        <SkeletonBlock width="100%" height={120} borderRadius={BorderRadius.lg} />
        <View style={{ height: Spacing.lg }} />
        <SkeletonBlock width="100%" height={200} borderRadius={BorderRadius.lg} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: Spacing.md,
  },
  chipRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  cardSkeleton: {
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
  },
  cardContent: {
    padding: Spacing.sm,
  },
});
