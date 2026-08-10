import { BlurView } from 'expo-blur';
import * as Haptics from 'expo-haptics';
import { useState } from 'react';
import { Modal, Platform, Pressable, StyleSheet, TextInput, View } from 'react-native';
import Animated, { FadeIn, SlideInDown } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { Button } from '@/components/ui/button';
import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type DuckSendSheetProps = {
  visible: boolean;
  memberName: string;
  onClose: () => void;
  onSent: () => void;
};

export function DuckSendSheet({ visible, memberName, onClose, onSent }: DuckSendSheetProps) {
  const theme = useTheme();
  const [note, setNote] = useState('');
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  function reset() {
    setNote('');
    setSending(false);
    setSent(false);
  }

  async function handleSend() {
    setSending(true);
    if (Platform.OS !== 'web') Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    await new Promise((resolve) => setTimeout(resolve, 700));
    setSending(false);
    setSent(true);
    await new Promise((resolve) => setTimeout(resolve, 900));
    onSent();
    reset();
  }

  function handleClose() {
    if (sending) return;
    reset();
    onClose();
  }

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={handleClose}>
      <Pressable style={styles.backdrop} onPress={handleClose}>
        <Animated.View entering={FadeIn.duration(150)} style={StyleSheet.absoluteFill}>
          <BlurView intensity={30} tint="dark" style={StyleSheet.absoluteFill} />
        </Animated.View>
      </Pressable>

      <Animated.View entering={SlideInDown.duration(250)} style={styles.sheetWrapper}>
        <SafeAreaView edges={['bottom']} style={[styles.sheet, { backgroundColor: theme.card }]}>
          {sent ? (
            <View style={styles.successWrapper}>
              <ThemedText style={styles.successEmoji}>🦆</ThemedText>
              <ThemedText type="sectionTitle" style={styles.center}>
                Duck sent!
              </ThemedText>
              <ThemedText type="small" themeColor="textSecondary" style={styles.center}>
                {memberName} will get a notification.
              </ThemedText>
            </View>
          ) : (
            <>
              <View style={styles.handle} />
              <ThemedText type="sectionTitle" style={styles.center}>
                Send {memberName} a duck 🦆
              </ThemedText>
              <ThemedText type="small" themeColor="textSecondary" style={styles.center}>
                A little rubber duck says you crossed paths. Add a note if you&apos;d like.
              </ThemedText>
              <TextInput
                placeholder="Optional note…"
                placeholderTextColor={theme.textSecondary}
                value={note}
                onChangeText={setNote}
                multiline
                style={[
                  styles.noteInput,
                  { backgroundColor: theme.backgroundElement, color: theme.text, borderColor: theme.border },
                ]}
              />
              <Button label="Send Duck" variant="duck" onPress={handleSend} loading={sending} />
              <Button label="Cancel" variant="ghost" onPress={handleClose} disabled={sending} />
            </>
          )}
        </SafeAreaView>
      </Animated.View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    ...StyleSheet.absoluteFill,
  },
  sheetWrapper: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
  },
  sheet: {
    borderTopLeftRadius: Radius.xl,
    borderTopRightRadius: Radius.xl,
    padding: Spacing.four,
    gap: Spacing.three,
  },
  handle: {
    alignSelf: 'center',
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#00000020',
    marginBottom: Spacing.one,
  },
  center: {
    textAlign: 'center',
  },
  noteInput: {
    borderRadius: Radius.md,
    borderWidth: StyleSheet.hairlineWidth,
    padding: Spacing.three,
    minHeight: 72,
    textAlignVertical: 'top',
  },
  successWrapper: {
    alignItems: 'center',
    gap: Spacing.two,
    paddingVertical: Spacing.five,
  },
  successEmoji: {
    fontSize: 56,
  },
});
