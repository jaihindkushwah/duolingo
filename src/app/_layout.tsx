import "../../global.css";
import { Stack } from "expo-router";
import { useLoadedFonts } from "@/hooks/use-loaded-fonts";
import { ClerkLoaded, ClerkProvider } from "@clerk/expo";
import { tokenCache } from "@/lib/clerk";

const publishableKey = process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY!;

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

  return (
    <ClerkProvider publishableKey={publishableKey} tokenCache={tokenCache}>
      <ClerkLoaded>
        <Stack
          screenOptions={{
            headerShown: false,
          }}
        />
      </ClerkLoaded>
    </ClerkProvider>
  );
}
