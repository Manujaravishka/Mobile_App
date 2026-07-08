import { useCallback } from 'react';
import { StyleSheet, Text, TouchableOpacity, View, Dimensions } from 'react-native';
import Animated, { useAnimatedStyle, withSpring, useSharedValue } from 'react-native-reanimated';
import { Colors, Typography, Spacing, BorderRadius } from '../constants/theme';
import type { Book } from '../types';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CARD_WIDTH = SCREEN_WIDTH * 0.55;

interface ContinueReadingCardProps {
  book: Book;
  progress?: number;
  onPress: (book: Book) => void;
}

export default function ContinueReadingCard({ book, progress = 0, onPress }: ContinueReadingCardProps) {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePress = useCallback(() => {
    scale.value = withSpring(0.95, { damping: 15 }, () => {
      scale.value = withSpring(1, { damping: 12 });
    });
    onPress(book);
  }, [book, onPress, scale]);

  return (
    <Animated.View style={[styles.wrapper, animatedStyle]}>
      <TouchableOpacity onPress={handlePress} activeOpacity={0.95} style={styles.container}>
        <View style={styles.coverSection}>
          <View style={styles.coverPlaceholder}>
            <Text style={styles.coverText}>{book.title.charAt(0)}</Text>
          </View>
        </View>
        <View style={styles.info}>
          <Text style={styles.title} numberOfLines={1}>{book.title}</Text>
          <Text style={styles.author} numberOfLines={1}>{book.author}</Text>
          <View style={styles.progressContainer}>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: `${progress}%` }]} />
            </View>
            <Text style={styles.progressText}>{Math.round(progress)}%</Text>
          </View>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: CARD_WIDTH,
    marginRight: Spacing.sm,
  },
  container: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius['2xl'],
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  coverSection: {
    height: CARD_WIDTH * 0.6,
    backgroundColor: Colors.surfaceSecondary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  coverPlaceholder: {
    width: 56,
    height: 56,
    borderRadius: 16,
    backgroundColor: Colors.gold + '20',
    justifyContent: 'center',
    alignItems: 'center',
  },
  coverText: {
    fontSize: 24,
    fontWeight: '800',
    color: Colors.gold,
  },
  info: {
    padding: Spacing.md,
    gap: 4,
  },
  title: {
    fontSize: Typography.sizes.md,
    fontWeight: Typography.weights.bold,
    color: Colors.text,
  },
  author: {
    fontSize: Typography.sizes.xs,
    color: Colors.textSecondary,
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    marginTop: Spacing.xs,
  },
  progressBar: {
    flex: 1,
    height: 4,
    backgroundColor: Colors.border,
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: Colors.gold,
    borderRadius: 2,
  },
  progressText: {
    fontSize: Typography.sizes.xs,
    fontWeight: Typography.weights.bold,
    color: Colors.gold,
  },
});
