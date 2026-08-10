import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';

type EmptyStateProps = {
  emoji?: string;
  title: string;
  subtitle?: string;
};

export function EmptyState({ emoji = '🦆', title, subtitle }: EmptyStateProps) {
  return (
    <View style={styles.wrapper}>
      <ThemedText style={styles.emoji}>{emoji}</ThemedText>
      <ThemedText type="sectionTitle" style={styles.center}>
        {title}
      </ThemedText>
      {subtitle ? (
        <ThemedText type="small" themeColor="textSecondary" style={styles.center}>
          {subtitle}
        </ThemedText>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.two,
    paddingVertical: Spacing.six,
    paddingHorizontal: Spacing.four,
  },
  emoji: {
    fontSize: 40,
  },
  center: {
    textAlign: 'center',
  },
});
