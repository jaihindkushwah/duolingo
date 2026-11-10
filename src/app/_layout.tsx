import "../../global.css";
import { Stack } from "expo-router";
import { useLoadedFonts } from "@/hooks/use-loaded-fonts";

export default function RootLayout() {
  const { loaded, error } = useLoadedFonts();

  if (!loaded && !error) {
    return null;
  }

  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    />
  );
}
