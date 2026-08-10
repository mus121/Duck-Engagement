import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { Avatar } from '@/components/ui/avatar';
import { EmptyState } from '@/components/ui/empty-state';
import { ScreenHeader } from '@/components/ui/screen-header';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { formatRelativeTime } from '@/lib/format-time';
import { duckReceiptsWithMember } from '@/mocks/ducks';

export default function DucksReceivedScreen() {
  const theme = useTheme();
  const receipts = duckReceiptsWithMember();

  return (
    <View style={[styles.flex, { backgroundColor: theme.background }]}>
      <SafeAreaView edges={['top']} style={styles.flex}>
        <ScreenHeader title="Ducks Received" />

        {receipts.length === 0 ? (
          <EmptyState title="No ducks yet" subtitle="When someone ducks you, it'll show up here." />
        ) : (
          <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
            {receipts.map(({ receipt, member }) => (
              <Pressable
                key={receipt.id}
                onPress={() => router.push({ pathname: '/user/[id]', params: { id: member.id } })}
                style={({ pressed }) => [styles.row, pressed && styles.rowPressed]}>
                <Avatar uri={member.avatar} name={member.name} size={48} />
                <View style={styles.rowInfo}>
                  <ThemedText type="small">
                    <ThemedText type="smallBold">{member.name}</ThemedText> sent you a duck 🦆
                  </ThemedText>
                  {receipt.note ? (
                    <ThemedText type="small" themeColor="textSecondary">
                      “{receipt.note}”
                    </ThemedText>
                  ) : null}
                  <ThemedText type="caption" themeColor="textSecondary">
                    {formatRelativeTime(receipt.sentAt)}
                  </ThemedText>
                </View>
                {!receipt.seen ? <View style={[styles.unseenDot, { backgroundColor: theme.primary }]} /> : null}
              </Pressable>
            ))}
          </ScrollView>
        )}
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  content: {
    paddingHorizontal: Spacing.three,
    paddingBottom: Spacing.five,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
    paddingVertical: Spacing.two,
  },
  rowPressed: {
    opacity: 0.6,
  },
  rowInfo: {
    flex: 1,
    gap: 2,
  },
  unseenDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
});
