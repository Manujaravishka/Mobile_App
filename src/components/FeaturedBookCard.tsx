import { useCallback } from 'react';
import { StyleSheet, Text, TouchableOpacity, View, Dimensions } from 'react-native';
import { Bookmark, Star, ChevronRight } from 'lucide-react-native';
import Animated, { useAnimatedStyle, withSpring, useSharedValue, withTiming } from 'react-native-reanimated';
import { Colors, Typography, Spacing, BorderRadius } from '../constants/theme';
import type { Book } from '../types';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CARD_WIDTH = SCREEN_WIDTH - Spacing.lg * 2;

interface FeaturedBookCardProps {
  book: Book;
  onPress: (book: Book) => void;
  onBookmark?: (book: Book) => void;
}

export default function FeaturedBookCard({ book, onPress, onBookmark }: FeaturedBookCardProps) {
  const scale = useSharedValue(0.95);
  const opacity = useSharedValue(0);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ scale: scale.value }],
  }));

  const handlePress = useCallback(() => {
    scale.value = withSpring(0.97, { damping: 15 }, () => {
      scale.value = withSpring(1, { damping: 12 });
    });
    onPress(book);
  }, [book, onPress, scale]);

  return (
    <Animated.View style={[styles.wrapper, animatedStyle]}>
      <TouchableOpacity onPress={handlePress} activeOpacity={0.95} style={styles.container}>
        <View style={styles.content}>
          <View style={styles.badgeRow}>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>FEATURED THIS WEEK</Text>
            </View>
            <TouchableOpacity
              onPress={() => onBookmark?.(book)}
              style={styles.bookmarkButton}
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            >
              <Bookmark size={16} color={Colors.gold} />
            </TouchableOpacity>
          </View>

          <View style={styles.bookInfo}>
            <Text style={styles.bookTitle} numberOfLines={2}>{book.title}</Text>
            <Text style={styles.bookAuthor}>{book.author}</Text>
          </View>

          {book.description ? (
            <Text style={styles.description} numberOfLines={2}>{book.description}</Text>
          ) : null}

          <View style={styles.bottomRow}>
            <View style={styles.ratingContainer}>
              <Star size={14} color={Colors.gold} fill={Colors.gold} />
              <Text style={styles.ratingText}>{book.rating?.toFixed(1)}</Text>
            </View>
            <TouchableOpacity onPress={handlePress} style={styles.readButton}>
              <Text style={styles.readButtonText}>Read Now</Text>
              <ChevronRight size={16} color={Colors.bg} />
            </TouchableOpacity>
          </View>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.lg,
  },
  container: {
    width: '100%',
    backgroundColor: Colors.surfaceSecondary,
    borderRadius: BorderRadius['3xl'],
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  content: {
    padding: Spacing.lg,
    gap: Spacing.sm,
  },
  badgeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.xs,
  },
  badge: {
    backgroundColor: Colors.gold + '20',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs + 2,
    borderRadius: BorderRadius.full,
    borderWidth: 1,
    borderColor: Colors.gold + '40',
  },
  badgeText: {
    fontSize: Typography.sizes.xs - 1,
    fontWeight: Typography.weights.bold,
    color: Colors.gold,
    letterSpacing: Typography.letterSpacing.widest,
  },
  bookmarkButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  bookInfo: {
    gap: 4,
  },
  bookTitle: {
    fontSize: Typography.sizes.xxl,
    fontWeight: Typography.weights.bold,
    color: Colors.text,
    lineHeight: Typography.lineHeights.xxl,
  },
  bookAuthor: {
    fontSize: Typography.sizes.md,
    color: Colors.textSecondary,
    fontWeight: Typography.weights.medium,
  },
  description: {
    fontSize: Typography.sizes.sm,
    color: Colors.textMuted,
    lineHeight: Typography.lineHeights.md,
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: Spacing.sm,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  ratingText: {
    fontSize: Typography.sizes.md,
    fontWeight: Typography.weights.bold,
    color: Colors.gold,
  },
  readButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: Colors.gold,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm + 2,
    borderRadius: BorderRadius.full,
  },
  readButtonText: {
    fontSize: Typography.sizes.sm,
    fontWeight: Typography.weights.bold,
    color: Colors.bg,
  },
});
