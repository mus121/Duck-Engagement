import { Image } from 'expo-image';
import { useLocalSearchParams } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { EmptyState } from '@/components/ui/empty-state';
import { ScreenHeader } from '@/components/ui/screen-header';
import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { formatRelativeTime } from '@/lib/format-time';
import { ChatMessage, getConversationById } from '@/mocks/chats';
import { getMemberById } from '@/mocks/users';

function hashBars(id: string) {
  let seed = 0;
  for (let i = 0; i < id.length; i++) seed = (seed * 31 + id.charCodeAt(i)) % 1000;
  return Array.from({ length: 18 }, (_, i) => 6 + ((seed + i * 37) % 18));
}

function VoiceBubble({ message, mine }: { message: Extract<ChatMessage, { type: 'voice' }>; mine: boolean }) {
  const theme = useTheme();
  const [playing, setPlaying] = useState(false);
  const bars = hashBars(message.id);

  return (
    <Pressable onPress={() => setPlaying((v) => !v)} style={styles.voiceRow}>
      <View style={[styles.voicePlayButton, { backgroundColor: mine ? 'rgba(255,255,255,0.25)' : theme.primary }]}>
        <SymbolView
          name={{ ios: playing ? 'pause.fill' : 'play.fill', android: playing ? 'pause' : 'play_arrow', web: playing ? 'pause' : 'play_arrow' }}
          size={12}
          tintColor="#FFFFFF"
        />
      </View>
      <View style={styles.voiceBars}>
        {bars.map((height, i) => (
          <View
            key={i}
            style={[
              styles.voiceBar,
              { height, backgroundColor: mine ? 'rgba(255,255,255,0.7)' : theme.textSecondary },
            ]}
          />
        ))}
      </View>
      <ThemedText type="caption" style={{ color: mine ? '#FFFFFF' : theme.textSecondary }}>
        0:{String(message.durationSeconds).padStart(2, '0')}
      </ThemedText>
    </Pressable>
  );
}

export default function ChatConversationScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const theme = useTheme();
  const conversation = getConversationById(id);
  const member = conversation ? getMemberById(conversation.memberId) : undefined;
  const [messages, setMessages] = useState<ChatMessage[]>(conversation?.messages ?? []);
  const [draft, setDraft] = useState('');

  if (!conversation || !member) {
    return (
      <View style={[styles.flex, { backgroundColor: theme.background }]}>
        <ScreenHeader />
        <EmptyState title="Conversation not found" />
      </View>
    );
  }

  function appendMessage(message: ChatMessage) {
    setMessages((prev) => [...prev, message]);
  }

  function sendText() {
    if (!draft.trim()) return;
    appendMessage({ id: `local-${Date.now()}`, sender: 'me', type: 'text', text: draft.trim(), sentAt: new Date().toISOString() });
    setDraft('');
  }

  function sendMockImage() {
    appendMessage({
      id: `local-${Date.now()}`,
      sender: 'me',
      type: 'image',
      uri: `https://picsum.photos/seed/sent-${Date.now()}/700/700`,
      sentAt: new Date().toISOString(),
    });
  }

  function sendMockVoice() {
    appendMessage({
      id: `local-${Date.now()}`,
      sender: 'me',
      type: 'voice',
      durationSeconds: 5 + Math.floor(Math.random() * 25),
      sentAt: new Date().toISOString(),
    });
  }

  return (
    <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <SafeAreaView edges={['top']} style={[styles.flex, { backgroundColor: theme.background }]}>
        <ScreenHeader title={member.name} />

        <ScrollView contentContainerStyle={styles.messages} showsVerticalScrollIndicator={false}>
          {messages.map((message) => {
            const mine = message.sender === 'me';
            return (
              <View key={message.id} style={[styles.messageRow, mine ? styles.rowMine : styles.rowThem]}>
                {message.type === 'text' ? (
                  <View
                    style={[
                      styles.bubble,
                      mine
                        ? { backgroundColor: theme.primary, borderBottomRightRadius: 4 }
                        : { backgroundColor: theme.backgroundElement, borderBottomLeftRadius: 4 },
                    ]}>
                    <ThemedText style={{ color: mine ? theme.primaryText : theme.text }}>{message.text}</ThemedText>
                  </View>
                ) : message.type === 'image' ? (
                  <Image source={{ uri: message.uri }} style={styles.imageBubble} contentFit="cover" />
                ) : (
                  <View
                    style={[
                      styles.bubble,
                      styles.voiceBubble,
                      mine
                        ? { backgroundColor: theme.primary, borderBottomRightRadius: 4 }
                        : { backgroundColor: theme.backgroundElement, borderBottomLeftRadius: 4 },
                    ]}>
                    <VoiceBubble message={message} mine={mine} />
                  </View>
                )}
                <ThemedText type="caption" themeColor="textSecondary" style={mine ? styles.center : undefined}>
                  {formatRelativeTime(message.sentAt)}
                </ThemedText>
              </View>
            );
          })}
        </ScrollView>

        <View style={[styles.inputBar, { borderColor: theme.border }]}>
          <Pressable onPress={sendMockImage} hitSlop={8}>
            <SymbolView
              name={{ ios: 'camera.fill', android: 'photo_camera', web: 'photo_camera' }}
              size={20}
              tintColor={theme.textSecondary}
            />
          </Pressable>
          <Pressable onPress={sendMockVoice} hitSlop={8}>
            <SymbolView name={{ ios: 'mic.fill', android: 'mic', web: 'mic' }} size={20} tintColor={theme.textSecondary} />
          </Pressable>
          <TextInput
            value={draft}
            onChangeText={setDraft}
            placeholder="Message"
            placeholderTextColor={theme.textSecondary}
            style={[styles.textInput, { backgroundColor: theme.backgroundElement, color: theme.text }]}
            multiline
          />
          <Pressable
            onPress={sendText}
            disabled={!draft.trim()}
            style={[styles.sendButton, { backgroundColor: draft.trim() ? theme.primary : theme.backgroundSelected }]}>
            <SymbolView
              name={{ ios: 'arrow.up', android: 'arrow_upward', web: 'arrow_upward' }}
              size={16}
              tintColor={draft.trim() ? theme.primaryText : theme.textSecondary}
            />
          </Pressable>
        </View>
      </SafeAreaView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  messages: {
    padding: Spacing.three,
    gap: Spacing.two,
  },
  messageRow: {
    maxWidth: '78%',
    gap: 2,
  },
  rowMine: {
    alignSelf: 'flex-end',
    alignItems: 'flex-end',
  },
  rowThem: {
    alignSelf: 'flex-start',
    alignItems: 'flex-start',
  },
  bubble: {
    borderRadius: Radius.lg,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
  },
  imageBubble: {
    width: 200,
    height: 200,
    borderRadius: Radius.lg,
  },
  voiceBubble: {
    minWidth: 180,
  },
  voiceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
  voicePlayButton: {
    width: 26,
    height: 26,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },
  voiceBars: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
    flex: 1,
  },
  voiceBar: {
    width: 2,
    borderRadius: 1,
  },
  center: {
    textAlign: 'right',
  },
  inputBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  textInput: {
    flex: 1,
    borderRadius: Radius.pill,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
    maxHeight: 100,
  },
  sendButton: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
