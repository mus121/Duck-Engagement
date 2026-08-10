import { router } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { Button } from '@/components/ui/button';
import { SocialButton } from '@/components/ui/social-button';
import { TextField } from '@/components/ui/text-field';
import { Spacing } from '@/constants/theme';
import { useSession } from '@/context/session-context';
import { useTheme } from '@/hooks/use-theme';

export default function SignupScreen() {
  const theme = useTheme();
  const { signUp, signInWithGoogle, signInWithApple } = useSession();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState<'email' | 'google' | 'apple' | null>(null);

  async function handleSignup() {
    setLoading('email');
    await signUp(name, email, password);
    setLoading(null);
  }

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <SafeAreaView style={[styles.flex, { backgroundColor: theme.background }]}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <View style={styles.header}>
            <ThemedText style={styles.mark}>🦆</ThemedText>
            <ThemedText type="display">Join the community</ThemedText>
            <ThemedText themeColor="textSecondary">Create an account to start ducking.</ThemedText>
          </View>

          <View style={styles.form}>
            <TextField
              label="Name"
              placeholder="Your name"
              value={name}
              onChangeText={setName}
              icon={
                <SymbolView
                  name={{ ios: 'person', android: 'person', web: 'person' }}
                  size={16}
                  tintColor={theme.textSecondary}
                />
              }
            />
            <TextField
              label="Email"
              placeholder="you@example.com"
              autoCapitalize="none"
              keyboardType="email-address"
              value={email}
              onChangeText={setEmail}
              icon={
                <SymbolView
                  name={{ ios: 'envelope', android: 'mail', web: 'mail' }}
                  size={16}
                  tintColor={theme.textSecondary}
                />
              }
            />
            <TextField
              label="Password"
              placeholder="••••••••"
              secureToggle
              value={password}
              onChangeText={setPassword}
              icon={
                <SymbolView
                  name={{ ios: 'lock', android: 'lock', web: 'lock' }}
                  size={16}
                  tintColor={theme.textSecondary}
                />
              }
            />
            <Button
              label="Create Account"
              onPress={handleSignup}
              loading={loading === 'email'}
              disabled={!name || !email || !password}
            />
          </View>

          <View style={styles.divider}>
            <View style={[styles.line, { backgroundColor: theme.border }]} />
            <ThemedText type="caption" themeColor="textSecondary">
              or continue with
            </ThemedText>
            <View style={[styles.line, { backgroundColor: theme.border }]} />
          </View>

          <View style={styles.socials}>
            <SocialButton
              provider="google"
              onPress={async () => {
                setLoading('google');
                await signInWithGoogle();
                setLoading(null);
              }}
            />
            <SocialButton
              provider="apple"
              onPress={async () => {
                setLoading('apple');
                await signInWithApple();
                setLoading(null);
              }}
            />
          </View>

          <Pressable onPress={() => router.push('/(auth)/login')} style={styles.footerLink}>
            <ThemedText type="small" themeColor="textSecondary">
              Already have an account? <ThemedText type="small" themeColor="primary">Log in</ThemedText>
            </ThemedText>
          </Pressable>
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
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: Spacing.five,
    gap: Spacing.four,
    paddingVertical: Spacing.six,
  },
  header: {
    gap: Spacing.one,
  },
  mark: {
    fontSize: 40,
    marginBottom: Spacing.two,
  },
  form: {
    gap: Spacing.three,
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
  line: {
    flex: 1,
    height: StyleSheet.hairlineWidth,
  },
  socials: {
    gap: Spacing.two,
  },
  footerLink: {
    alignItems: 'center',
    paddingTop: Spacing.two,
  },
});
