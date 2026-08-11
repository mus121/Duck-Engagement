import { Image, type ImageSource } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { useRef, useState } from "react";
import {
  Dimensions,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { ThemedText } from "@/components/themed-text";
import { Button } from "@/components/ui/button";
import { Spacing } from "@/constants/theme";
import { useSession } from "@/context/session-context";
import { useTheme } from "@/hooks/use-theme";

const { width } = Dimensions.get("window");

const duckImage: ImageSource = require("@/assets/images/duck-premium.png");
const locationImage: ImageSource = require("@/assets/images/location.png");
const chatImage: ImageSource = require("@/assets/images/chat.png");

type Slide = {
  gradient: readonly [string, string];
  title: string;
  subtitle: string;
  emoji?: string;
  image?: ImageSource;
};

const slides: Slide[] = [
  {
    image: duckImage,
    gradient: ["#C1541E", "#4B5A34"] as const,
    title: "Meet the Jeep Ducking tradition",
    subtitle:
      "Owners leave small rubber ducks on Jeeps they cross paths with — a wave hello from one trail lover to another.",
  },
  {
    image: locationImage,
    gradient: ["#C1541E", "#4B5A34"] as const,
    title: "Find your local community",
    subtitle:
      "See nearby Jeep owners on the map, check out their rig, and say hi before you duck them.",
  },
  {
    image: chatImage,
    gradient: ["#C1541E", "#4B5A34"] as const,
    title: "Duck, chat, and connect",
    subtitle:
      "Send a duck, start a conversation, and find your next trail crew.",
  },
];

export default function OnboardingScreen() {
  const theme = useTheme();
  const { completeOnboarding } = useSession();
  const [index, setIndex] = useState(0);
  const scrollRef = useRef<ScrollView>(null);

  const isLast = index === slides.length - 1;

  function onScroll(event: NativeSyntheticEvent<NativeScrollEvent>) {
    const page = Math.round(event.nativeEvent.contentOffset.x / width);
    if (page !== index) setIndex(page);
  }

  function goNext() {
    if (isLast) {
      completeOnboarding();
      router.replace("/(auth)/login");
      return;
    }
    const nextIndex = index + 1;
    // Set state directly rather than relying solely on onMomentumScrollEnd, which
    // react-native-web doesn't reliably fire for programmatic scrollTo() calls.
    setIndex(nextIndex);
    scrollRef.current?.scrollTo({ x: width * nextIndex, animated: true });
  }

  return (
    <View style={[styles.flex, { backgroundColor: theme.background }]}>
      <ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={onScroll}
        style={styles.flex}
      >
        {slides.map((slide) => (
          <View key={slide.title} style={[styles.slide, { width }]}>
            <LinearGradient colors={slide.gradient} style={styles.hero}>
              {slide.image ? (
                <Image
                  source={slide.image}
                  style={styles.heroImage}
                  contentFit="contain"
                />
              ) : (
                <ThemedText style={styles.emoji}>{slide.emoji}</ThemedText>
              )}
            </LinearGradient>
          </View>
        ))}
      </ScrollView>

      <SafeAreaView edges={["bottom"]} style={styles.footer}>
        <View style={styles.copy}>
          <ThemedText type="display" style={styles.center}>
            {slides[index].title}
          </ThemedText>
          <ThemedText
            type="default"
            themeColor="textSecondary"
            style={styles.center}
          >
            {slides[index].subtitle}
          </ThemedText>
        </View>

        <View style={styles.dots}>
          {slides.map((slide, i) => (
            <View
              key={slide.title}
              style={[
                styles.dot,
                {
                  backgroundColor:
                    i === index ? theme.primary : theme.backgroundSelected,
                },
              ]}
            />
          ))}
        </View>

        <Button
          label={isLast ? "Get Started" : "Next"}
          onPress={goNext}
          size="lg"
        />

        {!isLast ? (
          <Pressable
            onPress={() => {
              completeOnboarding();
              router.replace("/(auth)/login");
            }}
          >
            <ThemedText
              type="small"
              themeColor="textSecondary"
              style={styles.center}
            >
              Skip
            </ThemedText>
          </Pressable>
        ) : null}
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  slide: {
    alignItems: "center",
    justifyContent: "center",
  },
  hero: {
    width: 220,
    height: 220,
    borderRadius: 110,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  heroImage: {
    width: 140,
    height: 140,
    borderRadius: 32,
  },
  emoji: {
    fontSize: 88,
    lineHeight: 96,
  },
  footer: {
    gap: Spacing.four,
    paddingHorizontal: Spacing.five,
    paddingTop: Spacing.three,
  },
  copy: {
    gap: Spacing.two,
  },
  center: {
    textAlign: "center",
  },
  dots: {
    flexDirection: "row",
    justifyContent: "center",
    gap: Spacing.two,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
});
