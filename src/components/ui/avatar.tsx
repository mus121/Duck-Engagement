import { Image } from 'expo-image';
import { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { useTheme } from '@/hooks/use-theme';

const RING_COLORS = ['primary', 'accent', 'duck'] as const;

function initialsFor(name: string) {
  const parts = name.trim().split(/\s+/);
  return ((parts[0]?.[0] ?? '') + (parts[1]?.[0] ?? '')).toUpperCase();
}

function colorIndexFor(name: string) {
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = (hash + name.charCodeAt(i)) % RING_COLORS.length;
  return hash;
}

type AvatarProps = {
  uri?: string;
  name: string;
  size?: number;
  online?: boolean;
  badge?: ReactNode;
};

export function Avatar({ uri, name, size = 48, online, badge }: AvatarProps) {
  const theme = useTheme();
  const fallbackColor = theme[RING_COLORS[colorIndexFor(name)]];

  return (
    <View style={{ width: size, height: size }}>
      {uri ? (
        <Image
          source={{ uri }}
          style={[styles.image, { width: size, height: size, borderRadius: size / 2 }]}
          contentFit="cover"
          transition={150}
        />
      ) : (
        <View
          style={[
            styles.fallback,
            { width: size, height: size, borderRadius: size / 2, backgroundColor: fallbackColor },
          ]}>
          <ThemedText style={{ color: theme.primaryText, fontSize: size * 0.36, fontWeight: '700' }}>
            {initialsFor(name)}
          </ThemedText>
        </View>
      )}
      {online ? (
        <View
          style={[
            styles.onlineDot,
            {
              backgroundColor: theme.success,
              borderColor: theme.background,
              width: size * 0.28,
              height: size * 0.28,
              borderRadius: (size * 0.28) / 2,
            },
          ]}
        />
      ) : null}
      {badge ? <View style={styles.badgeSlot}>{badge}</View> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  image: {
    backgroundColor: '#00000010',
  },
  fallback: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  onlineDot: {
    position: 'absolute',
    right: -1,
    bottom: -1,
    borderWidth: 2,
  },
  badgeSlot: {
    position: 'absolute',
    right: -4,
    bottom: -4,
  },
});
