export const Colors = {
  bg: '#0B0B0C',
  surface: '#151517',
  surfaceSecondary: '#1D1D20',
  surfaceElevated: '#1A1A1E',
  border: '#2A2A2F',
  borderLight: '#38383D',
  text: '#F7F4EE',
  textSecondary: '#A3A3A8',
  textMuted: '#6B6B72',
  gold: '#D4A72C',
  goldLight: '#E8C84A',
  goldDark: '#B08A20',
  cream: '#F3E6C6',
  error: '#FF5C5C',
  success: '#4ADE80',
  overlay: 'rgba(0,0,0,0.7)',
  skeleton: '#151517',
  skeletonHighlight: '#1D1D20',
};

export const Typography = {
  sizes: {
    xs: 11,
    sm: 13,
    md: 15,
    lg: 17,
    xl: 20,
    xxl: 26,
    xxxl: 32,
    display: 40,
  },
  lineHeights: {
    xs: 16,
    sm: 20,
    md: 22,
    lg: 26,
    xl: 28,
    xxl: 34,
    xxxl: 40,
    display: 48,
  },
  weights: {
    regular: '400' as const,
    medium: '500' as const,
    semibold: '600' as const,
    bold: '700' as const,
    extrabold: '800' as const,
  },
  letterSpacing: {
    tight: -0.3,
    normal: 0,
    wide: 0.5,
    wider: 1,
    widest: 2,
  },
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
  xxxl: 64,
};

export const BorderRadius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  '2xl': 18,
  '3xl': 24,
  full: 9999,
};
