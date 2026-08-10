import { Pressable, StyleProp, StyleSheet, View, ViewStyle } from 'react-native';

import { cardShadow, Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type CardProps = {
  children: React.ReactNode;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
  elevated?: boolean;
  padded?: boolean;
};

export function Card({ children, onPress, style, elevated = true, padded = true }: CardProps) {
  const theme = useTheme();
  const content = (
    <View
      style={[
        styles.base,
        padded && styles.padded,
        { backgroundColor: theme.card, borderColor: theme.border },
        elevated && cardShadow(0.08),
        style,
      ]}>
      {children}
    </View>
  );

  if (!onPress) return content;

  return (
    <Pressable onPress={onPress} style={({ pressed }) => pressed && styles.pressed}>
      {content}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: Radius.lg,
    borderWidth: StyleSheet.hairlineWidth,
  },
  padded: {
    padding: Spacing.three,
  },
  pressed: {
    opacity: 0.85,
  },
});
