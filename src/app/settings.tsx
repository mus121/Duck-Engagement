import { router } from 'expo-router';
import { AndroidSymbol, SFSymbol, SymbolView } from 'expo-symbols';
import { ReactNode, useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Switch, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { Card } from '@/components/ui/card';
import { ScreenHeader } from '@/components/ui/screen-header';
import { Spacing } from '@/constants/theme';
import { useSession } from '@/context/session-context';
import { useTheme } from '@/hooks/use-theme';

type RowIcon = { ios: SFSymbol; android: AndroidSymbol; web: AndroidSymbol };

function Row({
  icon,
  label,
  right,
  onPress,
  danger,
}: {
  icon: RowIcon;
  label: string;
  right?: ReactNode;
  onPress?: () => void;
  danger?: boolean;
}) {
  const theme = useTheme();
  return (
    <Pressable
      onPress={onPress}
      disabled={!onPress}
      style={({ pressed }) => [styles.row, pressed && onPress && styles.rowPressed]}>
      <SymbolView name={icon} size={18} tintColor={danger ? theme.danger : theme.textSecondary} />
      <ThemedText type="default" themeColor={danger ? 'danger' : 'text'} style={styles.rowLabel}>
        {label}
      </ThemedText>
      {right ??
        (onPress ? (
          <SymbolView
            name={{ ios: 'chevron.right', android: 'chevron_right', web: 'chevron_right' }}
            size={14}
            tintColor={theme.textSecondary}
          />
        ) : null)}
    </Pressable>
  );
}

function SectionLabel({ children }: { children: string }) {
  return (
    <ThemedText type="caption" themeColor="textSecondary" style={styles.sectionLabel}>
      {children}
    </ThemedText>
  );
}

export default function SettingsScreen() {
  const theme = useTheme();
  const { signOut } = useSession();
  const [pushEnabled, setPushEnabled] = useState(true);
  const [duckAlerts, setDuckAlerts] = useState(true);
  const [shareLocation, setShareLocation] = useState(true);

  function confirmDeleteAccount() {
    Alert.alert('Delete Account', 'This permanently deletes your profile, ducks, and messages. This cannot be undone.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => signOut() },
    ]);
  }

  return (
    <View style={[styles.flex, { backgroundColor: theme.background }]}>
      <SafeAreaView edges={['top']} style={styles.flex}>
        <ScreenHeader title="Settings" />
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <SectionLabel>ACCOUNT</SectionLabel>
          <Card padded={false} style={styles.card}>
            <Row
              icon={{ ios: 'person.crop.circle', android: 'account_circle', web: 'account_circle' }}
              label="Edit Profile"
              onPress={() => router.push('/settings/edit-profile')}
            />
          </Card>

          <SectionLabel>PREFERENCES</SectionLabel>
          <Card padded={false} style={styles.card}>
            <Row
              icon={{ ios: 'bell', android: 'notifications', web: 'notifications' }}
              label="Push Notifications"
              right={<Switch value={pushEnabled} onValueChange={setPushEnabled} trackColor={{ true: theme.primary }} />}
            />
            <View style={[styles.divider, { backgroundColor: theme.border }]} />
            <Row
              icon={{ ios: 'drop', android: 'water_drop', web: 'water_drop' }}
              label="Duck Alerts"
              right={<Switch value={duckAlerts} onValueChange={setDuckAlerts} trackColor={{ true: theme.primary }} />}
            />
            <View style={[styles.divider, { backgroundColor: theme.border }]} />
            <Row
              icon={{ ios: 'location', android: 'location_on', web: 'location_on' }}
              label="Share Precise Location"
              right={<Switch value={shareLocation} onValueChange={setShareLocation} trackColor={{ true: theme.primary }} />}
            />
          </Card>

          <SectionLabel>PAYMENT</SectionLabel>
          <Card padded={false} style={styles.card}>
            <Row
              icon={{ ios: 'creditcard', android: 'credit_card', web: 'credit_card' }}
              label="Manage Subscription"
              onPress={() => router.push('/settings/payment')}
            />
          </Card>

          <SectionLabel>ABOUT</SectionLabel>
          <Card padded={false} style={styles.card}>
            <Row icon={{ ios: 'questionmark.circle', android: 'help', web: 'help' }} label="Help & Support" />
            <View style={[styles.divider, { backgroundColor: theme.border }]} />
            <Row
              icon={{ ios: 'info.circle', android: 'info', web: 'info' }}
              label="App Version"
              right={<ThemedText type="small" themeColor="textSecondary">1.0.0</ThemedText>}
            />
          </Card>

          <SectionLabel>DANGER ZONE</SectionLabel>
          <Card padded={false} style={styles.card}>
            <Row
              icon={{ ios: 'rectangle.portrait.and.arrow.right', android: 'logout', web: 'logout' }}
              label="Log Out"
              onPress={() => signOut()}
            />
            <View style={[styles.divider, { backgroundColor: theme.border }]} />
            <Row
              icon={{ ios: 'trash', android: 'delete', web: 'delete' }}
              label="Delete Account"
              danger
              onPress={confirmDeleteAccount}
            />
          </Card>
        </ScrollView>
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
    paddingBottom: Spacing.six,
    gap: Spacing.one,
  },
  sectionLabel: {
    marginTop: Spacing.four,
    marginBottom: Spacing.one,
    marginLeft: Spacing.one,
    letterSpacing: 0.5,
  },
  card: {
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.three,
  },
  rowPressed: {
    opacity: 0.6,
  },
  rowLabel: {
    flex: 1,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    marginLeft: Spacing.three + Spacing.three + Spacing.two,
  },
});
