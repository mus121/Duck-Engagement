import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { router, useLocalSearchParams } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { useState } from 'react';
import { Dimensions, ScrollView, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { DuckButton } from '@/components/ui/duck-button';
import { EmptyState } from '@/components/ui/empty-state';
import { ScreenHeader } from '@/components/ui/screen-header';
import { DuckSendSheet } from '@/components/duck-send-sheet';
import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { conversations } from '@/mocks/chats';
import { getMemberById } from '@/mocks/users';

const { width } = Dimensions.get('window');
const HERO_HEIGHT = 440;

export default function UserProfileScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const theme = useTheme();
  const member = getMemberById(id);
  const [photoIndex, setPhotoIndex] = useState(0);
  const [duckSheetVisible, setDuckSheetVisible] = useState(false);
  const [justDucked, setJustDucked] = useState(false);

  if (!member) {
    return (
      <View style={[styles.flex, { backgroundColor: theme.background }]}>
        <ScreenHeader />
        <EmptyState title="Member not found" subtitle="They may have moved on down the trail." />
      </View>
    );
  }

  const existingConversation = conversations.find((c) => c.memberId === member.id);

  return (
    <View style={[styles.flex, { backgroundColor: theme.background }]}>
      <ScrollView bounces={false} showsVerticalScrollIndicator={false}>
        <View style={styles.heroWrapper}>
          <ScrollView
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onMomentumScrollEnd={(e) => setPhotoIndex(Math.round(e.nativeEvent.contentOffset.x / width))}>
            {member.photos.map((photo) => (
              <Image key={photo} source={{ uri: photo }} style={styles.heroPhoto} contentFit="cover" />
            ))}
          </ScrollView>
          <LinearGradient colors={['rgba(0,0,0,0.35)', 'transparent']} style={styles.topScrim} />
          <LinearGradient colors={['transparent', 'rgba(0,0,0,0.65)']} style={styles.bottomScrim} />

          <View style={styles.floatingHeader}>
            <ScreenHeader transparent />
          </View>

          <View style={styles.dots}>
            {member.photos.map((photo, i) => (
              <View
                key={photo}
                style={[styles.dot, { backgroundColor: i === photoIndex ? '#FFFFFF' : 'rgba(255,255,255,0.4)' }]}
              />
            ))}
          </View>

          <View style={styles.heroCopy}>
            <ThemedText style={styles.heroName}>
              {member.name}, {member.age}
            </ThemedText>
            <View style={styles.heroMetaRow}>
              <SymbolView name={{ ios: 'mappin', android: 'location_on', web: 'location_on' }} size={13} tintColor="#FFFFFF" />
              <ThemedText style={styles.heroMeta}>{member.distanceMiles} mi away · {member.lastActiveLabel}</ThemedText>
            </View>
          </View>
        </View>

        <View style={styles.body}>
          <View style={[styles.jeepCard, { backgroundColor: theme.backgroundElement }]}>
            <View style={styles.jeepIconWrap}>
              <ThemedText style={styles.jeepEmoji}>🚙</ThemedText>
            </View>
            <View style={styles.flex}>
              <ThemedText type="caption" themeColor="textSecondary">DRIVES</ThemedText>
              <ThemedText type="smallBold">{member.jeepModel}</ThemedText>
            </View>
            <Badge label={`🦆 ${member.ducksSent}`} variant="duck" />
          </View>

          <ThemedText type="sectionTitle">About</ThemedText>
          <ThemedText themeColor="textSecondary">{member.bio}</ThemedText>

          <View style={styles.tagRow}>
            {member.tags.map((tag) => (
              <Badge key={tag} label={tag} variant="primary" />
            ))}
          </View>

          {member.photos.length > 1 ? (
            <>
              <ThemedText type="sectionTitle" style={styles.galleryLabel}>Photos</ThemedText>
              <View style={styles.grid}>
                {member.photos.map((photo) => (
                  <Image key={photo} source={{ uri: photo }} style={styles.gridPhoto} contentFit="cover" />
                ))}
              </View>
            </>
          ) : null}
        </View>
      </ScrollView>

      <View style={[styles.actionBar, { backgroundColor: theme.background, borderColor: theme.border }]}>
        <View style={styles.messageAction}>
          <Button
            label="Message"
            variant="secondary"
            disabled={!existingConversation}
            onPress={() =>
              existingConversation &&
              router.push({ pathname: '/chat/[id]', params: { id: existingConversation.id } })
            }
          />
          {!existingConversation ? (
            <ThemedText type="caption" themeColor="textSecondary" style={styles.center}>
              Send a duck to start chatting
            </ThemedText>
          ) : null}
        </View>
        <View style={styles.duckAction}>
          <DuckButton onPress={() => setDuckSheetVisible(true)} disabled={justDucked} label={justDucked ? 'Duck Sent 🦆' : 'Send a Duck'} />
        </View>
      </View>

      <DuckSendSheet
        visible={duckSheetVisible}
        memberName={member.name}
        onClose={() => setDuckSheetVisible(false)}
        onSent={() => {
          setDuckSheetVisible(false);
          setJustDucked(true);
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  heroWrapper: {
    height: HERO_HEIGHT,
  },
  heroPhoto: {
    width,
    height: HERO_HEIGHT,
  },
  topScrim: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 120,
  },
  bottomScrim: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 160,
  },
  floatingHeader: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
  },
  dots: {
    position: 'absolute',
    top: Spacing.two,
    left: Spacing.three,
    right: Spacing.three,
    flexDirection: 'row',
    gap: 4,
  },
  dot: {
    flex: 1,
    height: 3,
    borderRadius: 2,
  },
  heroCopy: {
    position: 'absolute',
    left: Spacing.three,
    right: Spacing.three,
    bottom: Spacing.three,
    gap: 4,
  },
  heroName: {
    color: '#FFFFFF',
    fontSize: 26,
    fontWeight: '700',
  },
  heroMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  heroMeta: {
    color: '#FFFFFF',
    fontSize: 13,
    opacity: 0.9,
  },
  body: {
    padding: Spacing.four,
    gap: Spacing.two,
  },
  jeepCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
    borderRadius: Radius.lg,
    padding: Spacing.three,
    marginBottom: Spacing.two,
  },
  jeepIconWrap: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  jeepEmoji: {
    fontSize: 26,
  },
  tagRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.one,
    marginTop: Spacing.one,
  },
  galleryLabel: {
    marginTop: Spacing.three,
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
  actionBar: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.three,
    padding: Spacing.three,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  messageAction: {
    flex: 1,
    gap: 4,
  },
  duckAction: {
    flex: 1,
  },
  center: {
    textAlign: 'center',
  },
});
