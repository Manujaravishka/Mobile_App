import { StyleSheet, Text, TouchableOpacity, View, Platform } from 'react-native';
import { Home, Library, Search, Heart, User } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors, Typography, Spacing, BorderRadius } from '../constants/theme';

export type TabKey = 'home' | 'library' | 'search' | 'favorites' | 'profile';

interface TabItem {
  key: TabKey;
  icon: typeof Home;
  label: string;
}

const TABS: TabItem[] = [
  { key: 'home', icon: Home, label: 'Home' },
  { key: 'library', icon: Library, label: 'Library' },
  { key: 'search', icon: Search, label: 'Search' },
  { key: 'favorites', icon: Heart, label: 'Favorites' },
  { key: 'profile', icon: User, label: 'Profile' },
];

interface BottomNavProps {
  activeTab: TabKey;
  onTabChange: (tab: TabKey) => void;
}

export default function BottomNav({ activeTab, onTabChange }: BottomNavProps) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingBottom: insets.bottom || Spacing.sm }]}>
      {TABS.map((tab) => {
        const isActive = activeTab === tab.key;
        const Icon = tab.icon;
        return (
          <TouchableOpacity
            key={tab.key}
            onPress={() => onTabChange(tab.key)}
            style={styles.tabItem}
            activeOpacity={0.6}
          >
            <Icon
              size={22}
              color={isActive ? Colors.gold : Colors.textMuted}
              fill={isActive ? Colors.gold : 'transparent'}
            />
            <Text style={[styles.tabLabel, isActive && styles.tabLabelActive]}>
              {tab.label}
            </Text>
            {isActive ? <View style={styles.activeIndicator} /> : null}
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: Colors.surface,
    borderTopLeftRadius: BorderRadius['3xl'],
    borderTopRightRadius: BorderRadius['3xl'],
    paddingTop: Spacing.sm + 4,
    paddingHorizontal: Spacing.sm,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3,
    paddingVertical: Spacing.xs,
    position: 'relative',
  },
  tabLabel: {
    fontSize: Typography.sizes.xs - 1,
    fontWeight: Typography.weights.medium,
    color: Colors.textMuted,
    letterSpacing: Typography.letterSpacing.wide,
  },
  tabLabelActive: {
    color: Colors.gold,
    fontWeight: Typography.weights.bold,
  },
  activeIndicator: {
    position: 'absolute',
    top: -1,
    width: 24,
    height: 3,
    borderRadius: 1.5,
    backgroundColor: Colors.gold,
  },
});
