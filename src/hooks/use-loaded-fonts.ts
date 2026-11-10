import { useEffect } from "react";
import { useFonts } from "expo-font";
import * as SplashScreen from "expo-splash-screen";
import { fontAssets } from "@/theme/fonts";

// Prevent auto-hiding the splash screen until fonts are loaded
SplashScreen.preventAutoHideAsync().catch(() => {
  // Ignore in environments where splash screen isn't available (e.g. web)
});

export function useLoadedFonts() {
  const [loaded, error] = useFonts(fontAssets);

  useEffect(() => {
    if (loaded || error) {
      SplashScreen.hideAsync().catch(() => {});
    }
  }, [loaded, error]);

  return { loaded, error };
}
