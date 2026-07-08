import { useCallback } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Colors, Typography, Spacing, BorderRadius } from '../constants/theme';
import type { BookCardProps } from '../types';

export default function BookCard({ book, onPress, style, variant = 'card' }: BookCardProps) {
  const handlePress = useCallback(() => {
    onPress?.(book);
  }, [book, onPress]);

  const isFeatured = variant === 'featured';

  if (isFeatured) {
    return (
      <Pressable
        onPress={handlePress}
        style={({ pressed }) => [
          styles.featuredCard,
          pressed && { opacity: 0.9 },
          style,
        ]}
      >
        <View style={styles.featuredContent}>
          <View style={styles.featuredTextCol}>
            <Text style={styles.featuredBadge}>📖 FEATURED</Text>
            <Text style={styles.featuredTitle} numberOfLines={2}>{book.title}</Text>
            <Text style={styles.featuredAuthor}>{book.author}</Text>
            {book.rating && (
              <View style={styles.ratingRow}>
                <Text style={styles.starIcon}>★</Text>
                <Text style={styles.ratingText}>{book.rating}</Text>
              </View>
            )}
          </View>
          <View style={styles.featuredBookIcon}>
            <Text style={styles.largeBookIcon}>📚</Text>
          </View>
        </View>
      </Pressable>
    );
  }

  return (
    <Pressable
      onPress={handlePress}
      style={({ pressed }) => [
        styles.card,
        pressed && { opacity: 0.85 },
        style,
      ]}
    >
      <View style={styles.coverPlaceholder}>
        <Text style={styles.coverIcon}>📖</Text>
      </View>
      <View style={styles.cardContent}>
        <Text style={styles.cardCategory}>{book.category || 'General'}</Text>
        <Text style={styles.cardTitle} numberOfLines={2}>{book.title}</Text>
        <Text style={styles.cardAuthor} numberOfLines={1}>{book.author || 'Unknown'}</Text>
        {book.rating && (
          <View style={styles.ratingRow}>
            <Text style={styles.starIcon}>★</Text>
            <Text style={styles.ratingText}>{book.rating}</Text>
          </View>
        )}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
    width: '47%',
    marginBottom: Spacing.sm,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  coverPlaceholder: {
    height: 140,
    backgroundColor: Colors.surfaceSecondary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  coverIcon: {
    fontSize: 40,
  },
  cardContent: {
    padding: Spacing.sm,
  },
  cardCategory: {
    fontSize: Typography.sizes.xs,
    fontWeight: Typography.weights.semibold,
    color: Colors.gold,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 2,
  },
  cardTitle: {
    fontSize: Typography.sizes.sm + 1,
    fontWeight: Typography.weights.semibold,
    color: Colors.text,
    lineHeight: 20,
    marginBottom: 2,
  },
  cardAuthor: {
    fontSize: Typography.sizes.xs + 1,
    color: Colors.textSecondary,
    marginBottom: 2,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  starIcon: {
    fontSize: 12,
    color: Colors.gold,
  },
  ratingText: {
    fontSize: Typography.sizes.xs,
    color: Colors.gold,
    fontWeight: Typography.weights.semibold,
  },
  featuredCard: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
    marginBottom: Spacing.lg,
    borderWidth: 1,
    borderColor: Colors.gold,
  },
  featuredContent: {
    flexDirection: 'row',
    padding: Spacing.lg,
  },
  featuredTextCol: {
    flex: 1,
    justifyContent: 'center',
  },
  featuredBadge: {
    fontSize: Typography.sizes.xs,
    fontWeight: Typography.weights.bold,
    color: Colors.gold,
    letterSpacing: 1,
    marginBottom: Spacing.sm,
  },
  featuredTitle: {
    fontSize: Typography.sizes.xl,
    fontWeight: Typography.weights.bold,
    color: Colors.text,
    marginBottom: Spacing.xs,
  },
  featuredAuthor: {
    fontSize: Typography.sizes.sm,
    color: Colors.textSecondary,
    marginBottom: Spacing.sm,
  },
  featuredBookIcon: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingLeft: Spacing.md,
  },
  largeBookIcon: {
    fontSize: 64,
  },
});
