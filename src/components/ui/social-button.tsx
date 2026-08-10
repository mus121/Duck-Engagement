import { SymbolView } from 'expo-symbols';
import { Platform, Pressable, StyleSheet } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type SocialButtonProps = {
  provider: 'google' | 'apple';
  onPress?: () => void;
};

export function SocialButton({ provider, onPress }: SocialButtonProps) {
  const theme = useTheme();
  const label = provider === 'google' ? 'Continue with Google' : 'Continue with Apple';

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        { backgroundColor: theme.backgroundElement, borderColor: theme.border },
        pressed && styles.pressed,
      ]}>
      {provider === 'apple' && Platform.OS === 'ios' ? (
        <SymbolView name={{ ios: 'apple.logo' }} size={16} tintColor={theme.text} />
      ) : provider === 'google' ? (
        <ThemedText type="smallBold" themeColor="primary">
          G
        </ThemedText>
      ) : null}
      <ThemedText type="smallBold">{label}</ThemedText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.two,
    borderRadius: Radius.pill,
    borderWidth: StyleSheet.hairlineWidth * 2,
    paddingVertical: Spacing.three,
  },
  pressed: {
    opacity: 0.7,
  },
});
