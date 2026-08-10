import { Redirect } from "expo-router";

import { useSession } from "@/context/session-context";

export default function AuthEntry() {
  const { hasOnboarded } = useSession();
  return (
    <Redirect href={hasOnboarded ? "/(auth)/login" : "/(auth)/onboarding"} />
  );
}
