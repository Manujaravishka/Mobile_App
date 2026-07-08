import { View, ViewProps } from 'react-native';
import { Colors } from '../constants/theme';

interface ThemedViewProps extends ViewProps {
  type?: keyof typeof Colors;
}

export function ThemedView({ style, type = 'bg', ...rest }: ThemedViewProps) {
  return (
    <View
      style={[{ backgroundColor: Colors[type] || Colors.bg }, style]}
      {...rest}
    />
  );
}

ThemedView.displayName = 'ThemedView';
