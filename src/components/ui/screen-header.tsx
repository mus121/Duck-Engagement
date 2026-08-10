import { BlurView } from 'expo-blur';
import { router } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { ReactNode } from 'react';
import { Platform, Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type ScreenHeaderProps = {
  title?: string;
  onBack?: () => void;
  right?: ReactNode;
  /** Floating circular back button over a hero image, no opaque background. */
  transparent?: boolean;
};

function BackButton({ floating, onPress }: { floating?: boolean; onPress: () => void }) {
  const theme = useTheme();

  const icon = (
    <SymbolView
      name={{ ios: 'chevron.left', android: 'arrow_back', web: 'arrow_back' }}
      size={18}
      weight="semibold"
      tintColor={floating ? '#FFFFFF' : theme.text}
    />
  );

  if (!floating) {
    return (
      <Pressable
        onPress={onPress}
        hitSlop={12}
        style={[styles.circleButton, { backgroundColor: theme.backgroundElement }]}>
        {icon}
      </Pressable>
    );
  }

  return (
    <Pressable onPress={onPress} hitSlop={12}>
      <BlurView
        intensity={40}
        tint="dark"
        style={styles.circleButton}
        experimentalBlurMethod={Platform.OS === 'android' ? 'dimezisBlurView' : undefined}>
        {icon}
      </BlurView>
    </Pressable>
  );
}

export function ScreenHeader({ title, onBack, right, transparent = false }: ScreenHeaderProps) {
  const insets = useSafeAreaInsets();
  const theme = useTheme();

  return (
    <View
      style={[
        styles.row,
        { paddingTop: insets.top + Spacing.two },
        !transparent && { backgroundColor: theme.background },
      ]}>
      <BackButton floating={transparent} onPress={onBack ?? (() => router.back())} />
      {title ? (
        <ThemedText type="sectionTitle" numberOfLines={1} style={styles.title}>
          {title}
        </ThemedText>
      ) : (
        <View style={styles.title} />
      )}
      <View style={styles.right}>{right}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.three,
    paddingBottom: Spacing.two,
    gap: Spacing.two,
  },
  circleButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  title: {
    flex: 1,
    textAlign: 'center',
  },
  right: {
    minWidth: 36,
    alignItems: 'flex-end',
  },
});
