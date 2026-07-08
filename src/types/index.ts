import type { NativeStackScreenProps } from '@react-navigation/native-stack';

export interface Book {
  id: string;
  title: string;
  author: string;
  imageUrl?: string;
  category?: string;
  description?: string;
  rating?: number;
  createdAt?: unknown;
}

export type RootStackParamList = {
  Login: undefined;
  Register: undefined;
  Dashboard: undefined;
  BookDetails: { book: Book };
};

export type LoginScreenProps = NativeStackScreenProps<RootStackParamList, 'Login'>;
export type RegisterScreenProps = NativeStackScreenProps<RootStackParamList, 'Register'>;
export type DashboardScreenProps = NativeStackScreenProps<RootStackParamList, 'Dashboard'>;
export type BookDetailsScreenProps = NativeStackScreenProps<RootStackParamList, 'BookDetails'>;

export interface UserData {
  uid: string;
  email: string | null;
  name?: string;
  profileImage?: string | null;
  createdAt?: unknown;
}

export interface AuthContextType {
  user: UserData | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  sendPasswordReset: (email: string) => Promise<void>;
}

export interface PrimaryButtonProps {
  title: string;
  onPress: () => void;
  loading?: boolean;
  disabled?: boolean;
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  fullWidth?: boolean;
  icon?: string;
  style?: object;
}

export interface AppTextInputProps {
  label?: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  icon?: string;
  isPassword?: boolean;
  keyboardType?: 'default' | 'email-address' | 'numeric' | 'phone-pad';
  autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';
  error?: string | null;
  editable?: boolean;
  multiline?: boolean;
  numberOfLines?: number;
}

export interface BookCardProps {
  book: Book;
  onPress?: (book: Book) => void;
  style?: object;
  variant?: 'card' | 'featured';
}

export interface SearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  onSubmit?: () => void;
}

export interface CategoryChipsProps {
  categories: string[];
  selected: string;
  onSelect: (category: string) => void;
}

export interface EmptyStateProps {
  title: string;
  subtitle?: string;
  actionLabel?: string;
  onAction?: () => void;
}

export interface ScreenContainerProps {
  children: React.ReactNode;
  style?: object;
}

export interface SectionHeaderProps {
  title: string;
  actionLabel?: string;
  onAction?: () => void;
}

export interface SkeletonBlockProps {
  width?: number | string;
  height?: number;
  borderRadius?: number;
  style?: object;
}

export interface HeaderProps {
  title: string;
  subtitle?: string;
  onBack?: () => void;
  rightAction?: React.ReactNode | (() => void);
  rightIcon?: string;
  onRightPress?: () => void;
}
