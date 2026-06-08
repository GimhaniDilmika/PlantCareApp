export const COLORS = {
  // Premium botanical palette
  primary: '#0F766E',       // rich teal green
  primaryDark: '#115E59',   // deep leaf teal
  primaryLight: '#14B8A6',  // fresh aqua leaf
  primaryPale: '#CCFBF1',   // soft aqua mint

  secondary: '#B45309',     // warm terracotta brown
  secondaryLight: '#F59E0B',// golden sunlight

  // Neutrals
  background: '#F4FBF7',    // clean greenhouse mist
  backgroundWarm: '#FFF7ED',
  surface: '#FFFFFF',
  surfaceAlt: '#ECFDF5',
  surfaceMuted: '#F1F5F9',

  // Text
  textDark: '#0F172A',
  textMed: '#475569',
  textLight: '#94A3B8',

  // Accents
  accentBlue: '#0EA5E9',    // watering
  accentYellow: '#FACC15',  // sunlight
  accentOrange: '#FB923C',  // fertilize
  accentPurple: '#8B5CF6',  // profile/insight
  accentRed: '#EF4444',     // urgent

  // Status
  urgent: '#EF4444',
  warning: '#F59E0B',
  healthy: '#22C55E',

  white: '#FFFFFF',
  black: '#020617',
  border: '#DDE8E2',
  overlay: 'rgba(15, 23, 42, 0.55)',
};

export const GRADIENTS = {
  primary: [COLORS.primaryDark, COLORS.primary, COLORS.primaryLight],
  mint: ['#E0FDF4', '#CCFBF1'],
  sunrise: ['#FFF7ED', '#FFEDD5'],
  urgent: ['#FFF1F2', '#FFE4E6'],
  profile: ['#D1FAE5', '#F4FBF7'],
};

export const FONTS = {
  displayBold: 'serif',
  regular: 'System',
  medium: 'System',
  bold: 'System',
};

export const SIZES = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,

  caption: 11,
  small: 13,
  body: 15,
  subheading: 17,
  heading: 22,
  title: 28,
  display: 36,

  buttonHeight: 52,
  inputHeight: 52,
  cardRadius: 22,
  pillRadius: 100,
  iconSize: 24,
  avatarSm: 40,
  avatarMd: 56,
  avatarLg: 80,
};

export const SHADOWS = {
  soft: {
    shadowColor: '#0F766E',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 14,
    elevation: 5,
  },
  medium: {
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.12,
    shadowRadius: 22,
    elevation: 9,
  },
  card: {
    shadowColor: '#0F766E',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.07,
    shadowRadius: 10,
    elevation: 4,
  },
};
