import { Image } from 'expo-image';
import { router } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { Button } from '@/components/ui/button';
import { Chip } from '@/components/ui/chip';
import { ScreenHeader } from '@/components/ui/screen-header';
import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { currentUser } from '@/mocks/users';

const availableTags = [
  'Rock Crawling',
  'Overlanding',
  'Winching',
  'Trail Repair',
  'Camping',
  'Photography',
  'Restoration',
  'Duck Art',
];

export default function EditProfileScreen() {
  const theme = useTheme();
  const [name, setName] = useState(currentUser.name);
  const [jeepModel, setJeepModel] = useState(currentUser.jeepModel);
  const [bio, setBio] = useState(currentUser.bio);
  const [tags, setTags] = useState<string[]>(currentUser.tags);
  const [saving, setSaving] = useState(false);

  function toggleTag(tag: string) {
    setTags((prev) => (prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]));
  }

  async function handleSave() {
    setSaving(true);
    await new Promise((resolve) => setTimeout(resolve, 500));
    setSaving(false);
    router.back();
  }

  return (
    <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <SafeAreaView edges={['top']} style={[styles.flex, { backgroundColor: theme.background }]}>
        <ScreenHeader title="Edit Profile" />
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <ThemedText type="smallBold" themeColor="textSecondary">PHOTOS</ThemedText>
          <View style={styles.photoGrid}>
            {currentUser.photos.map((photo) => (
              <View key={photo} style={styles.photoTile}>
                <Image source={{ uri: photo }} style={styles.photo} contentFit="cover" />
              </View>
            ))}
            <Pressable style={[styles.photoTile, styles.addTile, { borderColor: theme.border }]}>
              <SymbolView name={{ ios: 'plus', android: 'add', web: 'add' }} size={22} tintColor={theme.textSecondary} />
            </Pressable>
          </View>

          <ThemedText type="smallBold" themeColor="textSecondary" style={styles.label}>NAME</ThemedText>
          <TextInput
            value={name}
            onChangeText={setName}
            style={[styles.input, { backgroundColor: theme.backgroundElement, color: theme.text, borderColor: theme.border }]}
          />

          <ThemedText type="smallBold" themeColor="textSecondary" style={styles.label}>JEEP MODEL</ThemedText>
          <TextInput
            value={jeepModel}
            onChangeText={setJeepModel}
            style={[styles.input, { backgroundColor: theme.backgroundElement, color: theme.text, borderColor: theme.border }]}
          />

          <ThemedText type="smallBold" themeColor="textSecondary" style={styles.label}>BIO</ThemedText>
          <TextInput
            value={bio}
            onChangeText={setBio}
            multiline
            style={[
              styles.input,
              styles.bioInput,
              { backgroundColor: theme.backgroundElement, color: theme.text, borderColor: theme.border },
            ]}
          />

          <ThemedText type="smallBold" themeColor="textSecondary" style={styles.label}>TAGS</ThemedText>
          <View style={styles.tagRow}>
            {availableTags.map((tag) => (
              <Chip key={tag} label={tag} selected={tags.includes(tag)} onPress={() => toggleTag(tag)} />
            ))}
          </View>

          <Button label="Save Changes" onPress={handleSave} loading={saving} style={styles.saveButton} />
        </ScrollView>
      </SafeAreaView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  content: {
    paddingHorizontal: Spacing.three,
    paddingBottom: Spacing.six,
  },
  label: {
    marginTop: Spacing.three,
    marginBottom: Spacing.one,
  },
  photoGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.two,
    marginTop: Spacing.two,
  },
  photoTile: {
    width: '31%',
    aspectRatio: 0.8,
    borderRadius: Radius.md,
    overflow: 'hidden',
  },
  photo: {
    width: '100%',
    height: '100%',
  },
  addTile: {
    borderWidth: StyleSheet.hairlineWidth * 2,
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
  },
  input: {
    borderRadius: Radius.md,
    borderWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.three,
    fontSize: 15,
  },
  bioInput: {
    minHeight: 90,
    textAlignVertical: 'top',
  },
  tagRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.two,
  },
  saveButton: {
    marginTop: Spacing.five,
  },
});
