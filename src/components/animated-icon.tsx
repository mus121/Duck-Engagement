import * as SplashScreen from 'expo-splash-screen';
import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { Easing, Keyframe } from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';

import { ThemedText } from '@/components/themed-text';

const DURATION = 600;

/**
 * Stays covering the screen until `ready` (session status resolved), so the app never flashes
 * onboarding/tabs before the auth redirect decision is made.
 */
export function AnimatedSplashOverlay({ ready }: { ready: boolean }) {
  const [animate, setAnimate] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (!ready) return;
    SplashScreen.hideAsync().finally(() => {
      setAnimate(true);
    });
  }, [ready]);

  if (!visible) return null;

  const splashKeyframe = new Keyframe({
    0: {
      transform: [{ scale: 1 }],
      opacity: 1,
    },
    20: {
      opacity: 1,
    },
    70: {
      opacity: 0,
      easing: Easing.elastic(0.7),
    },
    100: {
      opacity: 0,
      transform: [{ scale: 1 }],
      easing: Easing.elastic(0.7),
    },
  });

  // const mark = (
  //   <>
  //     <ThemedText style={styles.mark}>🦆</ThemedText>
  //     <ThemedText type="display" style={styles.heading}>
  //       Duck Wave
  //     </ThemedText>
  //   </>
  // );

  return animate ? (
    <Animated.View
      entering={splashKeyframe.duration(DURATION).withCallback((finished) => {
        'worklet';
        if (finished) {
          scheduleOnRN(setVisible, false);
        }
      })}
      style={styles.splashOverlay}>
      {/* {mark} */}
    </Animated.View>
  ) : (
    // <View style={styles.splashOverlay}>{mark}</View>
    <View style={styles.splashOverlay} />
  );
}

const styles = StyleSheet.create({
  mark: {
    fontSize: 64,
  },
  heading: {
    marginTop: 12,
    color: '#F5F1E6',
  },
  splashOverlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: '#14130F',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000,
  },
});
