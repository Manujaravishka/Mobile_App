import { useCallback, useEffect, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View, ScrollView, FlatList, Alert, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Plus } from 'lucide-react-native';
import Animated, { useAnimatedStyle, useSharedValue, withDelay, withSpring, withTiming } from 'react-native-reanimated';
import { useAuth } from '../context/AuthContext';
import Header from '../components/Header';
import SearchBar from '../components/SearchBar';
import CategoryPills from '../components/CategoryPills';
import FeaturedBookCard from '../components/FeaturedBookCard';
import ContinueReadingCard from '../components/ContinueReadingCard';
import BookGridCard from '../components/BookGridCard';
import BottomNav from '../components/BottomNav';
import EmptyState from '../components/EmptyState';
import { Colors, Typography, Spacing } from '../constants/theme';
import type { Book, DashboardScreenProps } from '../types';
import type { TabKey } from '../components/BottomNav';

const CATEGORIES = ['All', 'Fiction', 'Mystery', 'Science', 'History', 'Business'];

const FEATURED_BOOK: Book = {
  id: 'featured-1',
  title: 'The Midnight Library',
  author: 'Matt Haig',
  category: 'Fiction',
  rating: 4.5,
  description: 'Between life and death there is a library. When Nora Seed finds herself in the Midnight Library, she has a chance to make things right.',
};

const SAMPLE_BOOKS: Book[] = [
  { id: '1', title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', category: 'Fiction', rating: 4.5, description: 'A story of Jay Gatsby and his love for Daisy Buchanan.' },
  { id: '2', title: 'A Brief History of Time', author: 'Stephen Hawking', category: 'Science', rating: 4.7 },
  { id: '3', title: 'Sapiens', author: 'Yuval Noah Harari', category: 'History', rating: 4.6 },
  { id: '4', title: 'Clean Code', author: 'Robert C. Martin', category: 'Technology', rating: 4.3 },
  { id: '5', title: '1984', author: 'George Orwell', category: 'Fiction', rating: 4.8 },
  { id: '6', title: 'The Republic', author: 'Plato', category: 'Philosophy', rating: 4.2 },
  { id: '7', title: 'The Art of War', author: 'Sun Tzu', category: 'History', rating: 4.4 },
  { id: '8', title: 'Thinking, Fast and Slow', author: 'Daniel Kahneman', category: 'Science', rating: 4.6 },
];

const CONTINUE_READING: (Book & { progress: number })[] = [
  { id: 'cr1', title: 'Dune', author: 'Frank Herbert', category: 'Science', rating: 4.6, progress: 72 },
  { id: 'cr2', title: 'The Alchemist', author: 'Paulo Coelho', category: 'Fiction', rating: 4.3, progress: 45 },
  { id: 'cr3', title: 'Atomic Habits', author: 'James Clear', category: 'Non-Fiction', rating: 4.8, progress: 89 },
  { id: 'cr4', title: 'The Da Vinci Code', author: 'Dan Brown', category: 'Mystery', rating: 4.1, progress: 33 },
];

function FadeInView({ children, delay = 0, style }: { children: React.ReactNode; delay?: number; style?: object }) {
  const opacity = useSharedValue(0);
  const translateY = useSharedValue(20);

  useEffect(() => {
    opacity.value = withDelay(delay, withTiming(1, { duration: 500 }));
    translateY.value = withDelay(delay, withSpring(0, { damping: 18, stiffness: 100 }));
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateY: translateY.value }],
  }));

  return <Animated.View style={[animatedStyle, style]}>{children}</Animated.View>;
}

function GreetingSection({ userName }: { userName: string }) {
  const getTimeBasedGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <View style={styles.greetingContainer}>
      <Text style={styles.greeting}>{getTimeBasedGreeting()}, {userName}</Text>
      <Text style={styles.greetingSub}>Find your next favorite story.</Text>
    </View>
  );
}

function ContinueReadingSection({ books, onBookPress }: { books: (Book & { progress: number })[]; onBookPress: (book: Book) => void }) {
  return (
    <View style={styles.sectionContainer}>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Continue Reading</Text>
        <TouchableOpacity onPress={() => {}}>
          <Text style={styles.seeAllText}>See All</Text>
        </TouchableOpacity>
      </View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.continueReadingScroll}
        decelerationRate="fast"
        snapToInterval={undefined}
      >
        {books.map((book) => (
          <ContinueReadingCard
            key={book.id}
            book={book}
            progress={book.progress}
            onPress={onBookPress}
          />
        ))}
      </ScrollView>
    </View>
  );
}

function PopularSection({ books, onBookPress }: { books: Book[]; onBookPress: (book: Book) => void }) {
  return (
    <View style={styles.sectionContainer}>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Popular This Week</Text>
        <TouchableOpacity onPress={() => {}}>
          <Text style={styles.seeAllText}>See All</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.popularGrid}>
        {books.map((book) => (
          <BookGridCard
            key={book.id}
            book={book}
            onPress={onBookPress}
            onBookmark={(b) => Alert.alert('Bookmark', `${b.title} has been bookmarked.`)}
          />
        ))}
      </View>
    </View>
  );
}

export default function DashboardScreen({ navigation }: DashboardScreenProps) {
  const { user, logout } = useAuth();
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState<TabKey>('home');
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const handleBookPress = useCallback((book: Book) => {
    navigation.navigate('BookDetails', { book });
  }, [navigation]);

  const handleLogout = useCallback(() => {
    Alert.alert('Sign Out', 'Are you sure you want to sign out?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Sign Out', style: 'destructive',
        onPress: async () => {
          try { await logout(); } catch { Alert.alert('Error', 'Failed to sign out. Please try again.'); }
        },
      },
    ]);
  }, [logout]);

  const handleAddBook = useCallback(() => {
    Alert.alert('Add Book', 'Book creation will be available soon.');
  }, []);

  const userName = user?.name || user?.email?.split('@')[0] || 'Reader';

  const filteredBooks = selectedCategory === 'All'
    ? SAMPLE_BOOKS
    : SAMPLE_BOOKS.filter((b) => b.category === selectedCategory);

  const searchedBooks = search
    ? filteredBooks.filter((b) =>
        b.title.toLowerCase().includes(search.toLowerCase()) ||
        b.author.toLowerCase().includes(search.toLowerCase()) ||
        (b.category && b.category.toLowerCase().includes(search.toLowerCase()))
      )
    : filteredBooks;

  return (
    <View style={[styles.safeArea, { paddingTop: insets.top }]}>
      <Header
        userName={userName}
        onNotificationPress={() => Alert.alert('Notifications', 'No new notifications.')}
        onProfilePress={() => setActiveTab('profile')}
        notificationCount={0}
      />

      <View style={styles.container}>
        {activeTab === 'home' && (
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.scrollContent}
          >
            <FadeInView delay={100}>
              <GreetingSection userName={userName} />
            </FadeInView>

            <FadeInView delay={200}>
              <FeaturedBookCard
                book={FEATURED_BOOK}
                onPress={handleBookPress}
                onBookmark={(b) => Alert.alert('Bookmarked', `${b.title} added to your bookmarks.`)}
              />
            </FadeInView>

            <FadeInView delay={300}>
              <View style={styles.searchWrapper}>
                <SearchBar
                  value={search}
                  onChangeText={setSearch}
                  placeholder="Search books, authors, genres..."
                />
              </View>
            </FadeInView>

            <FadeInView delay={400}>
              <CategoryPills
                categories={CATEGORIES}
                selected={selectedCategory}
                onSelect={setSelectedCategory}
              />
            </FadeInView>

            <FadeInView delay={500}>
              <ContinueReadingSection books={CONTINUE_READING} onBookPress={handleBookPress} />
            </FadeInView>

            <FadeInView delay={600}>
              <PopularSection books={searchedBooks} onBookPress={handleBookPress} />
            </FadeInView>

            <View style={{ height: Spacing.xxxl }} />
          </ScrollView>
        )}

        {activeTab === 'library' && (
          <View style={styles.tabContent}>
            <Text style={styles.screenTitle}>My Library</Text>
            <SearchBar value={search} onChangeText={setSearch} placeholder="Search your library..." />
            <FlatList
              data={SAMPLE_BOOKS}
              keyExtractor={(item) => item.id}
              numColumns={2}
              columnWrapperStyle={styles.bookRow}
              contentContainerStyle={styles.flatListContent}
              showsVerticalScrollIndicator={false}
              renderItem={({ item }) => <BookGridCard book={item} onPress={handleBookPress} />}
              ListEmptyComponent={<EmptyState title="No books yet" subtitle="Books you add will appear here" />}
            />
          </View>
        )}

        {activeTab === 'search' && (
          <View style={styles.tabContent}>
            <Text style={styles.screenTitle}>Search</Text>
            <SearchBar value={search} onChangeText={setSearch} placeholder="Search books, authors..." />
            <EmptyState title="Search your library" subtitle="Find any book in your collection" />
          </View>
        )}

        {activeTab === 'favorites' && (
          <View style={styles.tabContent}>
            <Text style={styles.screenTitle}>Favorites</Text>
            <EmptyState title="No favorites yet" subtitle="Books you love will appear here" />
          </View>
        )}

        {activeTab === 'profile' && (
          <ScrollView style={styles.tabContent} contentContainerStyle={styles.profileContent}>
            <View style={styles.profileHeader}>
              <View style={styles.profileAvatarLarge}>
                <Text style={styles.profileAvatarText}>{userName.charAt(0).toUpperCase()}</Text>
              </View>
              <Text style={styles.profileName}>{userName}</Text>
              <Text style={styles.profileEmail}>{user?.email || ''}</Text>
            </View>

            <View style={styles.profileMenu}>
              {[
                { icon: 'EDIT', label: 'Edit Profile', onPress: () => Alert.alert('Edit Profile', 'Coming soon.') },
                { icon: 'SETTINGS', label: 'Settings', onPress: () => Alert.alert('Settings', 'Coming soon.') },
                { icon: 'HELP', label: 'Help & Support', onPress: () => Alert.alert('Help', 'Support coming soon.') },
                { icon: 'INFO', label: 'About', onPress: () => Alert.alert('About', 'BookNest v1.0 — Your Premium Digital Library') },
              ].map((item, i) => (
                <TouchableOpacity key={item.label} onPress={item.onPress} style={styles.menuItem}>
                  <Text style={styles.menuIcon}>
                    {['✎', '⚙', '?', 'i'][i]}
                  </Text>
                  <Text style={styles.menuText}>{item.label}</Text>
                  <Text style={styles.menuArrow}>→</Text>
                </TouchableOpacity>
              ))}
            </View>

            <TouchableOpacity onPress={handleLogout} style={styles.logoutButton}>
              <Text style={styles.logoutButtonText}>Sign Out</Text>
            </TouchableOpacity>

            <View style={{ height: Spacing.xxl }} />
          </ScrollView>
        )}
      </View>

      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />

      <TouchableOpacity onPress={handleAddBook} style={styles.fab} activeOpacity={0.85}>
        <Plus size={24} color={Colors.bg} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.bg,
  },
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: Spacing.xl,
  },
  greetingContainer: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.xs,
    paddingBottom: Spacing.md,
  },
  greeting: {
    fontSize: Typography.sizes.xxl,
    fontWeight: Typography.weights.bold,
    color: Colors.text,
    letterSpacing: Typography.letterSpacing.tight,
  },
  greetingSub: {
    fontSize: Typography.sizes.md,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  searchWrapper: {
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.xs,
  },
  sectionContainer: {
    marginTop: Spacing.sm,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.sm,
  },
  sectionTitle: {
    fontSize: Typography.sizes.lg,
    fontWeight: Typography.weights.bold,
    color: Colors.text,
    letterSpacing: Typography.letterSpacing.wide,
  },
  seeAllText: {
    fontSize: Typography.sizes.sm,
    fontWeight: Typography.weights.semibold,
    color: Colors.gold,
  },
  continueReadingScroll: {
    paddingLeft: Spacing.lg,
    paddingRight: Spacing.sm,
  },
  popularGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: Spacing.lg,
    gap: Spacing.sm,
  },
  tabContent: {
    flex: 1,
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
  },
  screenTitle: {
    fontSize: Typography.sizes.xxl,
    fontWeight: Typography.weights.bold,
    color: Colors.text,
    marginBottom: Spacing.md,
  },
  bookRow: {
    gap: Spacing.sm,
  },
  flatListContent: {
    paddingBottom: 32,
  },
  profileContent: {
    paddingTop: Spacing.xl,
    paddingBottom: Spacing.xxl,
  },
  profileHeader: {
    alignItems: 'center',
    marginBottom: Spacing.xl,
  },
  profileAvatarLarge: {
    width: 80,
    height: 80,
    borderRadius: 24,
    backgroundColor: Colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.md,
    borderWidth: 2,
    borderColor: Colors.gold,
  },
  profileAvatarText: {
    fontSize: 32,
    fontWeight: '800',
    color: Colors.gold,
  },
  profileName: {
    fontSize: Typography.sizes.xl,
    fontWeight: Typography.weights.bold,
    color: Colors.text,
  },
  profileEmail: {
    fontSize: Typography.sizes.sm,
    color: Colors.textSecondary,
    marginTop: 4,
  },
  profileMenu: {
    backgroundColor: Colors.surface,
    borderRadius: 18,
    overflow: 'hidden',
    marginBottom: Spacing.xl,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
  },
  menuIcon: {
    fontSize: 18,
    width: 28,
    textAlign: 'center',
    color: Colors.textSecondary,
  },
  menuText: {
    flex: 1,
    fontSize: Typography.sizes.md,
    color: Colors.text,
    marginLeft: Spacing.sm,
  },
  menuArrow: {
    fontSize: 18,
    color: Colors.textMuted,
  },
  logoutButton: {
    backgroundColor: Colors.surface,
    borderRadius: 18,
    paddingVertical: Spacing.md,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  logoutButtonText: {
    fontSize: Typography.sizes.md,
    fontWeight: Typography.weights.semibold,
    color: Colors.error,
  },
  fab: {
    position: 'absolute',
    bottom: 100,
    right: Spacing.lg,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.gold,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: Colors.gold,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 8,
  },
});
