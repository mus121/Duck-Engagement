import { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ScreenHeader } from '@/components/ui/screen-header';
import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

/**
 * Payment purpose is an open product question (README.md "Open Questions" #2: duck packs vs.
 * subscription vs. boosts). These are placeholder options to validate the UI shell only.
 */
const duckPacks = [
  { id: 'p1', title: '10 Ducks', price: '$2.99', blurb: 'One-time pack' },
  { id: 'p2', title: '30 Ducks', price: '$6.99', blurb: 'Most popular', highlight: true },
  { id: 'p3', title: 'Unlimited Ducks', price: '$9.99/mo', blurb: 'Pro membership' },
];

export default function PaymentScreen() {
  const theme = useTheme();
  const [selected, setSelected] = useState('p2');

  return (
    <View style={[styles.flex, { backgroundColor: theme.background }]}>
      <SafeAreaView edges={['top']} style={styles.flex}>
        <ScreenHeader title="Payment & Subscription" />
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <Card>
            <View style={styles.currentPlanRow}>
              <View>
                <ThemedText type="smallBold">Current Plan</ThemedText>
                <ThemedText type="small" themeColor="textSecondary">5 free ducks per week</ThemedText>
              </View>
              <Badge label="FREE" variant="neutral" />
            </View>
          </Card>

          <ThemedText type="sectionTitle" style={styles.sectionTitle}>Get More Ducks</ThemedText>
          <View style={styles.packList}>
            {duckPacks.map((pack) => {
              const isSelected = selected === pack.id;
              return (
                <Card
                  key={pack.id}
                  onPress={() => setSelected(pack.id)}
                  elevated={false}
                  style={[
                    styles.packCard,
                    { borderColor: isSelected ? theme.primary : theme.border, borderWidth: isSelected ? 2 : StyleSheet.hairlineWidth },
                  ]}>
                  <View style={styles.packRow}>
                    <View style={styles.flex}>
                      <View style={styles.packTitleRow}>
                        <ThemedText type="smallBold">{pack.title}</ThemedText>
                        {pack.highlight ? <Badge label="BEST VALUE" variant="duck" /> : null}
                      </View>
                      <ThemedText type="small" themeColor="textSecondary">{pack.blurb}</ThemedText>
                    </View>
                    <ThemedText type="sectionTitle">{pack.price}</ThemedText>
                  </View>
                </Card>
              );
            })}
          </View>

          <Button label="Continue" onPress={() => {}} style={styles.continueButton} />

          <View style={[styles.note, { backgroundColor: theme.backgroundElement }]}>
            <ThemedText type="caption" themeColor="textSecondary">
              Pricing shown is a placeholder for the UI shell — the actual payment model (duck
              packs, subscription, or boosts) is still being confirmed with the product team.
            </ThemedText>
          </View>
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
    gap: Spacing.two,
  },
  currentPlanRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sectionTitle: {
    marginTop: Spacing.three,
    marginBottom: Spacing.one,
  },
  packList: {
    gap: Spacing.two,
  },
  packCard: {
    borderRadius: Radius.lg,
  },
  packRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  packTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
  continueButton: {
    marginTop: Spacing.two,
  },
  note: {
    borderRadius: Radius.md,
    padding: Spacing.three,
    marginTop: Spacing.two,
  },
});
