import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { Chip } from '@/components/ui/chip';
import { BottomTabInset, Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { exploreFilters, ExploreFilter, trailEvents } from '@/mocks/explore';
import { jeepMembers } from '@/mocks/users';

export default function ExploreScreen() {
  const theme = useTheme();
  const [filter, setFilter] = useState<ExploreFilter>('All');

  const showEvents = filter === 'All' || filter === 'Meetups' || filter === 'Featured';
  const showMembers = filter === 'All' || filter === 'Members' || filter === 'Featured';

  const communityMembers = filter === 'Featured'
    ? [...jeepMembers].sort((a, b) => b.ducksSent - a.ducksSent).slice(0, 6)
    : [...jeepMembers].sort((a, b) => b.distanceMiles - a.distanceMiles);

  return (
    <View style={[styles.flex, { backgroundColor: theme.background }]}>
      <SafeAreaView edges={['top']} style={styles.safeHeader}>
        <ThemedText type="sectionTitle">Explore</ThemedText>
        <ThemedText type="small" themeColor="textSecondary">
          Meetups, featured members, and the wider community.
        </ThemedText>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterRow}>
          <View style={styles.filterInner}>
            {exploreFilters.map((option) => (
              <Chip key={option} label={option} selected={filter === option} onPress={() => setFilter(option)} />
            ))}
          </View>
        </ScrollView>
      </SafeAreaView>

      <ScrollView
        contentContainerStyle={[styles.content, { paddingBottom: BottomTabInset + Spacing.four }]}
        showsVerticalScrollIndicator={false}>
        {showEvents ? (
          <View style={styles.section}>
            <ThemedText type="smallBold" themeColor="textSecondary" style={styles.sectionLabel}>
              TRAILS & MEETUPS
            </ThemedText>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.eventRow}>
              {trailEvents.map((event) => (
                <Pressable key={event.id} style={styles.eventCard}>
                  <Image source={{ uri: event.cover }} style={styles.eventCover} contentFit="cover" />
                  <LinearGradient colors={['transparent', 'rgba(0,0,0,0.75)']} style={styles.eventScrim} />
                  <View style={styles.eventCopy}>
                    <ThemedText style={styles.eventTitle} numberOfLines={2}>
                      {event.title}
                    </ThemedText>
                    <View style={styles.eventMetaRow}>
                      <SymbolView
                        name={{ ios: 'mappin', android: 'location_on', web: 'location_on' }}
                        size={12}
                        tintColor="#FFFFFF"
                      />
                      <ThemedText style={styles.eventMeta}>{event.location}</ThemedText>
                    </View>
                    <ThemedText style={styles.eventMeta}>
                      {event.dateLabel} · {event.attendeeCount} going
                    </ThemedText>
                  </View>
                </Pressable>
              ))}
            </ScrollView>
          </View>
        ) : null}

        {showMembers ? (
          <View style={styles.section}>
            <ThemedText type="smallBold" themeColor="textSecondary" style={styles.sectionLabel}>
              {filter === 'Featured' ? 'TOP DUCKERS' : 'MORE OF THE COMMUNITY'}
            </ThemedText>
            <View style={styles.grid}>
              {communityMembers.map((member) => (
                <Pressable
                  key={member.id}
                  style={styles.gridItem}
                  onPress={() => router.push({ pathname: '/user/[id]', params: { id: member.id } })}>
                  <Image source={{ uri: member.photos[0] }} style={styles.gridCover} contentFit="cover" />
                  <LinearGradient colors={['transparent', 'rgba(0,0,0,0.7)']} style={styles.gridScrim} />
                  <View style={styles.gridCopy}>
                    <ThemedText style={styles.gridName} numberOfLines={1}>
                      {member.name}
                    </ThemedText>
                    <ThemedText style={styles.gridMeta}>{member.distanceMiles} mi · 🦆 {member.ducksSent}</ThemedText>
                  </View>
                </Pressable>
              ))}
            </View>
          </View>
        ) : null}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  safeHeader: {
    paddingHorizontal: Spacing.three,
    gap: Spacing.one,
    paddingBottom: Spacing.two,
  },
  filterRow: {
    marginTop: Spacing.two,
  },
  filterInner: {
    flexDirection: 'row',
    gap: Spacing.two,
    paddingRight: Spacing.three,
  },
  content: {
    paddingTop: Spacing.two,
    gap: Spacing.five,
  },
  section: {
    gap: Spacing.two,
  },
  sectionLabel: {
    paddingHorizontal: Spacing.three,
    letterSpacing: 0.5,
  },
  eventRow: {
    paddingHorizontal: Spacing.three,
    gap: Spacing.three,
  },
  eventCard: {
    width: 240,
    height: 150,
    borderRadius: Radius.lg,
    overflow: 'hidden',
  },
  eventCover: {
    ...StyleSheet.absoluteFill,
  },
  eventScrim: {
    ...StyleSheet.absoluteFill,
  },
  eventCopy: {
    position: 'absolute',
    left: Spacing.two,
    right: Spacing.two,
    bottom: Spacing.two,
    gap: 2,
  },
  eventTitle: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  eventMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  eventMeta: {
    color: '#FFFFFF',
    fontSize: 11,
    opacity: 0.9,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: Spacing.three,
    gap: Spacing.three,
  },
  gridItem: {
    width: '47%',
    aspectRatio: 0.85,
    borderRadius: Radius.lg,
    overflow: 'hidden',
  },
  gridCover: {
    ...StyleSheet.absoluteFill,
  },
  gridScrim: {
    ...StyleSheet.absoluteFill,
  },
  gridCopy: {
    position: 'absolute',
    left: Spacing.two,
    right: Spacing.two,
    bottom: Spacing.two,
  },
  gridName: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
  gridMeta: {
    color: '#FFFFFF',
    fontSize: 11,
    opacity: 0.9,
  },
});
