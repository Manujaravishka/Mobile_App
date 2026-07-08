import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Bell, User } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors, Typography, Spacing, BorderRadius } from '../constants/theme';

interface HeaderProps {
  userName?: string;
  onNotificationPress?: () => void;
  onProfilePress?: () => void;
  notificationCount?: number;
}

export default function Header({ userName, onNotificationPress, onProfilePress, notificationCount }: HeaderProps) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingTop: insets.top + Spacing.sm }]}>
      <View style={styles.left}>
        <View style={styles.logoIcon}>
          <Text style={styles.logoLetter}>B</Text>
        </View>
        <View>
          <Text style={styles.logoText}>BookNest</Text>
          <Text style={styles.logoSubtitle}>YOUR PERSONAL LIBRARY</Text>
        </View>
      </View>
      <View style={styles.right}>
        <TouchableOpacity onPress={onNotificationPress} style={styles.iconButton}>
          <Bell size={20} color={Colors.textSecondary} />
          {notificationCount ? <View style={styles.badge} /> : null}
        </TouchableOpacity>
        <TouchableOpacity onPress={onProfilePress} style={styles.avatar}>
          <User size={18} color={Colors.textSecondary} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.md,
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  logoIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: Colors.gold,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoLetter: {
    fontSize: 20,
    fontWeight: '800',
    color: Colors.bg,
  },
  logoText: {
    fontSize: Typography.sizes.lg,
    fontWeight: Typography.weights.extrabold,
    color: Colors.text,
    letterSpacing: Typography.letterSpacing.wide,
  },
  logoSubtitle: {
    fontSize: Typography.sizes.xs - 1,
    fontWeight: Typography.weights.medium,
    color: Colors.gold,
    letterSpacing: Typography.letterSpacing.widest,
    marginTop: -1,
  },
  right: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  badge: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.gold,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: Colors.gold,
  },
});
