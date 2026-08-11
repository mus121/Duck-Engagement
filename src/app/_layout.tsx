import { DarkTheme, Stack, ThemeProvider } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";

import { AnimatedSplashOverlay } from "@/components/animated-icon";
import { SessionProvider, useSession } from "@/context/session-context";

SplashScreen.preventAutoHideAsync();

function RootNavigator() {
  const session = useSession();

  return (
    <>
      <AnimatedSplashOverlay ready={session.status !== "loading"} />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Protected guard={session.status === "guest"}>
          <Stack.Screen name="(auth)" />
        </Stack.Protected>
        <Stack.Protected guard={session.status === "authed"}>
          <Stack.Screen name="(tabs)" />
          <Stack.Screen
            name="user/[id]"
            options={{ animation: "slide_from_right" }}
          />
          <Stack.Screen
            name="ducks"
            options={{ animation: "slide_from_bottom" }}
          />
          <Stack.Screen
            name="chat/[id]"
            options={{ animation: "slide_from_right" }}
          />
          <Stack.Screen
            name="settings"
            options={{ animation: "slide_from_right" }}
          />
          <Stack.Screen
            name="settings/payment"
            options={{ animation: "slide_from_right" }}
          />
          <Stack.Screen
            name="settings/edit-profile"
            options={{ animation: "slide_from_right" }}
          />
        </Stack.Protected>
      </Stack>
    </>
  );
}

export default function RootLayout() {
  return (
    <ThemeProvider value={DarkTheme}>
      <StatusBar style="light" />
      <SessionProvider>
        <RootNavigator />
      </SessionProvider>
    </ThemeProvider>
  );
}
