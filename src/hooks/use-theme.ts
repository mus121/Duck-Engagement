import { Colors } from '@/constants/theme';

// The app is dark-only by design; it no longer follows the system color scheme.
export function useTheme() {
  return Colors.dark;
}
