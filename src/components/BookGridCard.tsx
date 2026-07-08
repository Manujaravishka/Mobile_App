import { useCallback } from 'react';
import { StyleSheet, Text, TouchableOpacity, View, Dimensions } from 'react-native';
import { Star, Bookmark } from 'lucide-react-native';
import Animated, { useAnimatedStyle, withSpring, useSharedValue } from 'react-native-reanimated';
import { Colors, Typography, Spacing, BorderRadius } from '../constants/theme';
import type { Book } from '../types';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CARD_WIDTH = (SCREEN_WIDTH - Spacing.lg * 2 - Spacing.sm) / 2;

interface BookGridCardProps {
  book: Book;
  onPress: (book: Book) => void;
  onBookmark?: (book: Book) => void;
}

export default function BookGridCard({ book, onPress, onBookmark }: BookGridCardProps) {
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
          {book.category ? (
            <View style={styles.categoryBadge}>
              <Text style={styles.categoryText}>{book.category}</Text>
            </View>
          ) : null}
          <TouchableOpacity
            onPress={() => onBookmark?.(book)}
            style={styles.bookmarkButton}
            hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }}
          >
            <Bookmark size={13} color={Colors.gold} />
          </TouchableOpacity>
        </View>
        <View style={styles.info}>
          <Text style={styles.title} numberOfLines={1}>{book.title}</Text>
          <Text style={styles.author} numberOfLines={1}>{book.author}</Text>
          {book.rating ? (
            <View style={styles.ratingRow}>
              <Star size={12} color={Colors.gold} fill={Colors.gold} />
              <Text style={styles.ratingText}>{book.rating.toFixed(1)}</Text>
            </View>
          ) : null}
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: CARD_WIDTH,
    marginBottom: Spacing.sm,
  },
  container: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius['2xl'],
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  coverSection: {
    height: CARD_WIDTH * 0.7,
    backgroundColor: Colors.surfaceSecondary,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  coverPlaceholder: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: Colors.gold + '15',
    justifyContent: 'center',
    alignItems: 'center',
  },
  coverText: {
    fontSize: 20,
    fontWeight: '800',
    color: Colors.gold,
  },
  categoryBadge: {
    position: 'absolute',
    top: Spacing.sm,
    left: Spacing.sm,
    backgroundColor: Colors.gold + '20',
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    borderRadius: BorderRadius.full,
    borderWidth: 1,
    borderColor: Colors.gold + '30',
  },
  categoryText: {
    fontSize: Typography.sizes.xs - 2,
    fontWeight: Typography.weights.bold,
    color: Colors.gold,
    letterSpacing: Typography.letterSpacing.wide,
    textTransform: 'uppercase',
  },
  bookmarkButton: {
    position: 'absolute',
    top: Spacing.sm,
    right: Spacing.sm,
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: Colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  info: {
    padding: Spacing.sm + 2,
    gap: 2,
  },
  title: {
    fontSize: Typography.sizes.sm,
    fontWeight: Typography.weights.bold,
    color: Colors.text,
  },
  author: {
    fontSize: Typography.sizes.xs,
    color: Colors.textSecondary,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 2,
  },
  ratingText: {
    fontSize: Typography.sizes.xs,
    fontWeight: Typography.weights.semibold,
    color: Colors.gold,
  },
});
