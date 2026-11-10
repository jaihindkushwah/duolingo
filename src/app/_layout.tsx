import "../../global.css";
import { useEffect, useRef } from "react";
import { Stack } from "expo-router";
import { useLoadedFonts } from "@/hooks/use-loaded-fonts";
import { ClerkLoaded, ClerkProvider, useUser } from "@clerk/expo";
import { PostHogProvider } from "posthog-react-native";
import { tokenCache } from "@/lib/clerk";
import { posthog } from "@/lib/posthog";

const publishableKey = process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY!;

function PostHogIdentity() {
  const { isLoaded, user } = useUser();
  const identifiedUserId = useRef<string | null>(null);

  useEffect(() => {
    if (!posthog || !isLoaded) {
      return;
    }

    if (!user) {
      posthog.reset();
      identifiedUserId.current = null;
      return;
    }

    if (identifiedUserId.current === user.id) {
      return;
    }

    if (identifiedUserId.current) {
      posthog.reset();
    }

    const personProperties: Record<string, string> = {};
    const email = user.primaryEmailAddress?.emailAddress;

    if (email) {
      personProperties.email = email;
    }

    if (user.fullName) {
      personProperties.name = user.fullName;
    }

    posthog.identify(user.id, personProperties);
    identifiedUserId.current = user.id;
  }, [isLoaded, user]);

  return null;
}

if (!publishableKey) {
  throw new Error(
    "Missing EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY. Please set it in your .env file."
  );
}

export default function RootLayout() {
  const { loaded, error } = useLoadedFonts();

  if (!loaded && !error) {
    return null;
  }

  const app = (
    <ClerkProvider publishableKey={publishableKey} tokenCache={tokenCache}>
      <ClerkLoaded>
        <PostHogIdentity />
        <Stack
          screenOptions={{
            headerShown: false,
          }}
        />
      </ClerkLoaded>
    </ClerkProvider>
  );

  return posthog ? <PostHogProvider client={posthog}>{app}</PostHogProvider> : app;
}
