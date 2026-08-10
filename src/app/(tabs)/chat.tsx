import { router } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { Avatar } from '@/components/ui/avatar';
import { EmptyState } from '@/components/ui/empty-state';
import { BottomTabInset, Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { ChatMessage, conversationsWithMember } from '@/mocks/chats';
import { formatRelativeTime } from '@/lib/format-time';

function previewFor(message: ChatMessage | undefined) {
  if (!message) return 'Say hello 👋';
  if (message.type === 'text') return message.text;
  if (message.type === 'image') return '📷 Photo';
  return '🎤 Voice message';
}

export default function ChatListScreen() {
  const theme = useTheme();
  const [query, setQuery] = useState('');
  const rows = conversationsWithMember().filter(({ member }) =>
    member.name.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <View style={[styles.flex, { backgroundColor: theme.background }]}>
      <SafeAreaView edges={['top']} style={styles.safeHeader}>
        <ThemedText type="sectionTitle">Chats</ThemedText>
        <View style={[styles.searchRow, { backgroundColor: theme.backgroundElement }]}>
          <SymbolView
            name={{ ios: 'magnifyingglass', android: 'search', web: 'search' }}
            size={16}
            tintColor={theme.textSecondary}
          />
          <TextInput
            placeholder="Search conversations"
            placeholderTextColor={theme.textSecondary}
            value={query}
            onChangeText={setQuery}
            style={[styles.searchInput, { color: theme.text }]}
          />
        </View>
      </SafeAreaView>

      {rows.length === 0 ? (
        <EmptyState title="No conversations yet" subtitle="Send a duck to a nearby member to start chatting." />
      ) : (
        <ScrollView
          contentContainerStyle={{ paddingBottom: BottomTabInset + Spacing.four }}
          showsVerticalScrollIndicator={false}>
          {rows.map(({ conversation, member }) => {
            const lastMessage = conversation.messages.at(-1);
            return (
              <Pressable
                key={conversation.id}
                onPress={() => router.push({ pathname: '/chat/[id]', params: { id: conversation.id } })}
                style={({ pressed }) => [styles.row, pressed && styles.rowPressed]}>
                <Avatar uri={member.avatar} name={member.name} size={52} online={member.online} />
                <View style={styles.rowInfo}>
                  <View style={styles.rowTop}>
                    <ThemedText type="smallBold" numberOfLines={1} style={styles.rowName}>
                      {member.name}
                    </ThemedText>
                    <ThemedText type="caption" themeColor="textSecondary">
                      {lastMessage ? formatRelativeTime(lastMessage.sentAt) : ''}
                    </ThemedText>
                  </View>
                  <View style={styles.rowBottom}>
                    <ThemedText
                      type="small"
                      themeColor={conversation.unreadCount > 0 ? 'text' : 'textSecondary'}
                      numberOfLines={1}
                      style={styles.rowPreview}>
                      {previewFor(lastMessage)}
                    </ThemedText>
                    {conversation.unreadCount > 0 ? (
                      <View style={[styles.unreadDot, { backgroundColor: theme.primary }]}>
                        <ThemedText style={styles.unreadDotText}>{conversation.unreadCount}</ThemedText>
                      </View>
                    ) : null}
                  </View>
                </View>
              </Pressable>
            );
          })}
        </ScrollView>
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
    gap: Spacing.two,
    paddingBottom: Spacing.two,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
    borderRadius: Radius.md,
    paddingHorizontal: Spacing.three,
  },
  searchInput: {
    flex: 1,
    paddingVertical: Spacing.two + Spacing.half,
    fontSize: 15,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
  },
  rowPressed: {
    opacity: 0.6,
  },
  rowInfo: {
    flex: 1,
    gap: 2,
  },
  rowTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  rowName: {
    flex: 1,
  },
  rowBottom: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.two,
  },
  rowPreview: {
    flex: 1,
  },
  unreadDot: {
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 5,
  },
  unreadDotText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
  },
});
