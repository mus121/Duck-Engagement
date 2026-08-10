import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { BottomTabInset, Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { currentUser } from '@/mocks/users';

const COVER_HEIGHT = 220;
const AVATAR_SIZE = 96;

export default function MyProfileScreen() {
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.flex, { backgroundColor: theme.background }]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: BottomTabInset + Spacing.four }}>
        <View style={styles.coverWrapper}>
          <Image source={{ uri: currentUser.photos[0] }} style={styles.cover} contentFit="cover" />
          <LinearGradient colors={['transparent', 'rgba(0,0,0,0.55)']} style={StyleSheet.absoluteFill} />
          <Pressable
            onPress={() => router.push('/settings')}
            style={[styles.settingsButton, { top: insets.top + Spacing.two }]}>
            <SymbolView
              name={{ ios: 'gearshape.fill', android: 'settings', web: 'settings' }}
              size={18}
              tintColor="#FFFFFF"
            />
          </Pressable>
        </View>

        <View style={styles.body}>
          <Image
            source={{ uri: currentUser.avatar }}
            style={[styles.avatar, { borderColor: theme.background }]}
            contentFit="cover"
          />

          <View style={styles.nameRow}>
            <ThemedText type="title" style={styles.nameText}>
              {currentUser.name}, {currentUser.age}
            </ThemedText>
          </View>
          <ThemedText themeColor="textSecondary">{currentUser.jeepModel}</ThemedText>
          <ThemedText style={styles.bio}>{currentUser.bio}</ThemedText>

          <View style={styles.tagRow}>
            {currentUser.tags.map((tag) => (
              <Badge key={tag} label={tag} variant="primary" />
            ))}
          </View>

          <View style={[styles.statsRow, { borderColor: theme.border }]}>
            <View style={styles.stat}>
              <ThemedText type="sectionTitle">{currentUser.ducksSent}</ThemedText>
              <ThemedText type="caption" themeColor="textSecondary">Ducks Sent</ThemedText>
            </View>
            <View style={[styles.statDivider, { backgroundColor: theme.border }]} />
            <View style={styles.stat}>
              <ThemedText type="sectionTitle">{currentUser.ducksReceived}</ThemedText>
              <ThemedText type="caption" themeColor="textSecondary">Ducks Received</ThemedText>
            </View>
            <View style={[styles.statDivider, { backgroundColor: theme.border }]} />
            <View style={styles.stat}>
              <ThemedText type="sectionTitle">{currentUser.connections}</ThemedText>
              <ThemedText type="caption" themeColor="textSecondary">Connections</ThemedText>
            </View>
          </View>

          <Button label="Edit Profile" variant="secondary" onPress={() => router.push('/settings/edit-profile')} />

          <ThemedText type="smallBold" themeColor="textSecondary" style={styles.photosLabel}>
            PHOTOS
          </ThemedText>
          <View style={styles.grid}>
            {currentUser.photos.map((photo) => (
              <Image key={photo} source={{ uri: photo }} style={styles.gridPhoto} contentFit="cover" />
            ))}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  coverWrapper: {
    height: COVER_HEIGHT,
  },
  cover: {
    width: '100%',
    height: '100%',
  },
  settingsButton: {
    position: 'absolute',
    right: Spacing.three,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(0,0,0,0.35)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  body: {
    paddingHorizontal: Spacing.four,
    gap: Spacing.two,
  },
  avatar: {
    width: AVATAR_SIZE,
    height: AVATAR_SIZE,
    borderRadius: AVATAR_SIZE / 2,
    borderWidth: 4,
    marginTop: -AVATAR_SIZE / 2,
  },
  nameRow: {
    marginTop: Spacing.one,
  },
  nameText: {
    fontSize: 26,
    lineHeight: 30,
  },
  bio: {
    marginTop: Spacing.one,
  },
  tagRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.one,
    marginTop: Spacing.one,
  },
  statsRow: {
    flexDirection: 'row',
    borderRadius: Radius.lg,
    borderWidth: StyleSheet.hairlineWidth,
    paddingVertical: Spacing.three,
    marginVertical: Spacing.two,
  },
  stat: {
    flex: 1,
    alignItems: 'center',
    gap: 2,
  },
  statDivider: {
    width: StyleSheet.hairlineWidth,
  },
  photosLabel: {
    marginTop: Spacing.three,
    letterSpacing: 0.5,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.two,
    marginTop: Spacing.two,
  },
  gridPhoto: {
    width: '31.5%',
    aspectRatio: 0.8,
    borderRadius: Radius.md,
  },
});
