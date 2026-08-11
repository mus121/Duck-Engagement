import { Image } from 'expo-image';
import { router } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { useState } from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { TopoBackground } from '@/components/topo-background';
import { Avatar } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { BottomTabInset, Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { unseenDuckCount } from '@/mocks/ducks';
import { jeepMembers } from '@/mocks/users';

type ViewMode = 'list' | 'map';

export default function HomeScreen() {
  const theme = useTheme();
  const [mode, setMode] = useState<ViewMode>('list');
  const sortedMembers = [...jeepMembers].sort((a, b) => a.distanceMiles - b.distanceMiles);

  return (
    <View style={[styles.flex, { backgroundColor: theme.background }]}>
      <SafeAreaView edges={['top']} style={styles.safeHeader}>
        <View style={styles.headerRow}>
          <View style={styles.brandRow}>
            <View>
              <ThemedText type="sectionTitle">Nearby</ThemedText>
              <ThemedText type="caption" themeColor="textSecondary">
                Austin, TX · within 10 mi
              </ThemedText>
            </View>
          </View>
          <Pressable
            onPress={() => router.push('/ducks')}
            hitSlop={12}
            style={[styles.bellButton, { backgroundColor: theme.backgroundElement }]}>
            <SymbolView
              name={{ ios: 'bell.fill', android: 'notifications', web: 'notifications' }}
              size={18}
              tintColor={theme.text}
            />
            {unseenDuckCount > 0 ? (
              <View style={[styles.bellBadge, { backgroundColor: theme.primary, borderColor: theme.background }]}>
                <ThemedText style={styles.bellBadgeText}>{unseenDuckCount}</ThemedText>
              </View>
            ) : null}
          </Pressable>
        </View>

        <View style={[styles.segmented, { backgroundColor: theme.backgroundElement }]}>
          {(['list', 'map'] as const).map((option) => (
            <Pressable
              key={option}
              onPress={() => setMode(option)}
              style={[
                styles.segment,
                mode === option && { backgroundColor: theme.card },
                mode === option && styles.segmentActiveShadow,
              ]}>
              <ThemedText
                type="smallBold"
                themeColor={mode === option ? 'text' : 'textSecondary'}
                style={styles.center}>
                {option === 'list' ? 'List' : 'Map'}
              </ThemedText>
            </Pressable>
          ))}
        </View>
      </SafeAreaView>

      {mode === 'list' ? (
        <ScrollView
          contentContainerStyle={[styles.listContent, { paddingBottom: BottomTabInset + Spacing.four }]}
          showsVerticalScrollIndicator={false}>
          {sortedMembers.map((member) => (
            <Card key={member.id} onPress={() => router.push({ pathname: '/user/[id]', params: { id: member.id } })} style={styles.memberCard}>
              <View style={styles.memberRow}>
                <Avatar uri={member.avatar} name={member.name} size={56} online={member.online} />
                <View style={styles.memberInfo}>
                  <View style={styles.memberNameRow}>
                    <ThemedText type="smallBold" numberOfLines={1} style={styles.memberName}>
                      {member.name}, {member.age}
                    </ThemedText>
                    <Badge label={`${member.distanceMiles} mi`} variant="neutral" />
                  </View>
                  <ThemedText type="small" themeColor="textSecondary" numberOfLines={1}>
                    {member.jeepModel}
                  </ThemedText>
                  <View style={styles.tagRow}>
                    {member.tags.slice(0, 2).map((tag) => (
                      <Badge key={tag} label={tag} variant="primary" />
                    ))}
                  </View>
                </View>
              </View>
            </Card>
          ))}
        </ScrollView>
      ) : (
        <View style={styles.mapWrapper}>
          <View style={StyleSheet.absoluteFill}>
            <TopoBackground />
          </View>
          {sortedMembers.map((member) => (
            <Pressable
              key={member.id}
              onPress={() => router.push({ pathname: '/user/[id]', params: { id: member.id } })}
              style={[
                styles.pin,
                { left: `${member.mapPosition.x * 100}%`, top: `${member.mapPosition.y * 100}%` },
              ]}>
              <View style={[styles.pinRing, { borderColor: theme.primary }]}>
                <Image source={{ uri: member.avatar }} style={styles.pinAvatar} contentFit="cover" />
              </View>
            </Pressable>
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  safeHeader: {
    paddingHorizontal: Spacing.three,
    gap: Spacing.three,
    paddingBottom: Spacing.two,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
  brandEmoji: {
    fontSize: 28,
  },
  bellButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bellBadge: {
    position: 'absolute',
    top: -2,
    right: -2,
    minWidth: 20,
    height: 20,
    borderRadius: 9,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 3,
  },
  bellBadgeText: {
    position: 'relative',
    bottom: 4,
    textAlign: 'center',
    color: '#FFFFFF',
    fontSize: 8,
    fontWeight: '700',
  },
  segmented: {
    flexDirection: 'row',
    borderRadius: Radius.pill,
    padding: 4,
  },
  segment: {
    flex: 1,
    paddingVertical: Spacing.two,
    borderRadius: Radius.pill,
  },
  segmentActiveShadow: Platform.select({
    web: { boxShadow: '0 2px 6px rgba(0,0,0,0.12)' },
    default: { shadowColor: '#000', shadowOpacity: 0.12, shadowRadius: 6, shadowOffset: { width: 0, height: 2 }, elevation: 2 },
  }),
  center: {
    textAlign: 'center',
  },
  listContent: {
    paddingHorizontal: Spacing.three,
    gap: Spacing.three,
    paddingTop: Spacing.two,
  },
  memberCard: {
    padding: Spacing.three,
  },
  memberRow: {
    flexDirection: 'row',
    gap: Spacing.three,
  },
  memberInfo: {
    flex: 1,
    gap: Spacing.half,
  },
  memberNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.two,
  },
  memberName: {
    flex: 1,
  },
  tagRow: {
    flexDirection: 'row',
    gap: Spacing.one,
    marginTop: Spacing.one,
  },
  mapWrapper: {
    flex: 1,
    overflow: 'hidden',
  },
  pin: {
    position: 'absolute',
    transform: [{ translateX: -22 }, { translateY: -22 }],
  },
  pinRing: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 3,
    padding: 2,
    backgroundColor: '#FFFFFF',
  },
  pinAvatar: {
    width: '100%',
    height: '100%',
    borderRadius: 18,
  },
});
