/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 *
 * Jeep Ducking palette: warm canvas/charcoal neutrals (not stark white/black), a trail-rust
 * `primary`, an olive `accent`, and a rubber-duck-yellow `duck` tone reserved for duck-specific UI.
 */

import '@/global.css';

import { Platform } from 'react-native';

export const Colors = {
  light: {
    text: '#1A1A18',
    textSecondary: '#6B6A63',
    background: '#FBF9F4',
    backgroundElement: '#F0EDE4',
    backgroundSelected: '#E7E2D3',
    border: '#E1DCCB',
    card: '#FFFFFF',
    primary: '#C1541E',
    primaryText: '#FFFFFF',
    accent: '#4B5A34',
    accentText: '#FFFFFF',
    duck: '#F5B93F',
    duckText: '#3A2A05',
    success: '#3F7D4E',
    danger: '#B3402A',
    warning: '#C68A1E',
  },
  dark: {
    text: '#F5F1E6',
    textSecondary: '#B4AFA0',
    background: '#14130F',
    backgroundElement: '#201F19',
    backgroundSelected: '#2B2A22',
    border: '#33322A',
    card: '#1C1B16',
    primary: '#E06B32',
    primaryText: '#14130F',
    accent: '#7C8F5C',
    accentText: '#14130F',
    duck: '#F5B93F',
    duckText: '#2A1F05',
    success: '#5FA873',
    danger: '#E06B54',
    warning: '#E0A83F',
  },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: 'var(--font-display)',
    serif: 'var(--font-serif)',
    rounded: 'var(--font-rounded)',
    mono: 'var(--font-mono)',
  },
});

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const Radius = {
  sm: 8,
  md: 12,
  lg: 20,
  xl: 28,
  pill: 999,
} as const;

/** Cross-platform card elevation (iOS shadow* + Android elevation). */
export function cardShadow(opacity = 0.12) {
  return Platform.select({
    web: { boxShadow: `0 4px 16px rgba(0, 0, 0, ${opacity})` },
    default: {
      shadowColor: '#000000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: opacity,
      shadowRadius: 12,
      elevation: 6,
    },
  });
}

export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
export const MaxContentWidth = 800;
