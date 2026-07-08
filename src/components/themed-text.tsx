import { StyleSheet, Text, TextProps } from 'react-native';
import { Colors, Typography } from '../constants/theme';

interface ThemedTextProps extends TextProps {
  type?: 'default' | 'defaultSemiBold' | 'title' | 'subtitle' | 'small' | 'smallBold' | 'link' | 'code';
  themeColor?: keyof typeof Colors;
}

export function ThemedText({ style, type = 'default', themeColor, ...rest }: ThemedTextProps) {
  return (
    <Text
      style={[
        { color: themeColor ? Colors[themeColor] : Colors.text },
        typeStyles[type] || typeStyles.default,
        style,
      ]}
      {...rest}
    />
  );
}

ThemedText.displayName = 'ThemedText';

const typeStyles = StyleSheet.create({
  default: {
    fontSize: Typography.sizes.md,
    lineHeight: Typography.lineHeights.md,
    fontWeight: Typography.weights.regular,
  },
  defaultSemiBold: {
    fontSize: Typography.sizes.md,
    fontWeight: Typography.weights.semibold,
  },
  title: {
    fontSize: Typography.sizes.xxxl,
    fontWeight: Typography.weights.bold,
  },
  subtitle: {
    fontSize: Typography.sizes.xl,
    fontWeight: Typography.weights.semibold,
  },
  small: {
    fontSize: Typography.sizes.sm,
    color: Colors.textSecondary,
  },
  smallBold: {
    fontSize: Typography.sizes.sm,
    fontWeight: Typography.weights.bold,
  },
  link: {
    fontSize: Typography.sizes.sm,
    color: Colors.gold,
  },
  code: {
    fontSize: Typography.sizes.sm,
    fontFamily: 'monospace',
  },
});
