import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type BadgeVariant = 'primary' | 'duck' | 'success' | 'danger' | 'neutral';

type BadgeProps = {
  label: string;
  variant?: BadgeVariant;
};

export function Badge({ label, variant = 'neutral' }: BadgeProps) {
  const theme = useTheme();

  const backgroundColor = {
    primary: theme.primary,
    duck: theme.duck,
    success: theme.success,
    danger: theme.danger,
    neutral: theme.backgroundSelected,
  }[variant];

  const textColor = {
    primary: theme.primaryText,
    duck: theme.duckText,
    success: '#FFFFFF',
    danger: '#FFFFFF',
    neutral: theme.textSecondary,
  }[variant];

  return (
    <View style={[styles.base, { backgroundColor }]}>
      <ThemedText type="caption" style={{ color: textColor, fontWeight: '700' }}>
        {label}
      </ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: Radius.pill,
    paddingHorizontal: Spacing.two,
    paddingVertical: Spacing.half,
    alignSelf: 'flex-start',
  },
});
