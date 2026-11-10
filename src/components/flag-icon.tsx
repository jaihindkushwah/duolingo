import React, { useState } from "react";
import { Image, StyleSheet, Text, View, ViewStyle } from "react-native";

interface FlagIconProps {
  code: string;
  size?: number;
  flagEmoji?: string;
  style?: ViewStyle;
}

// Map language codes to ISO 3166-1 alpha-2 country codes for flagcdn.com
const LANGUAGE_TO_COUNTRY: Record<string, string> = {
  es: "es", // Spanish -> Spain
  fr: "fr", // French -> France
  ja: "jp", // Japanese -> Japan
  jp: "jp",
  ko: "kr", // Korean -> South Korea
  kr: "kr",
  de: "de", // German -> Germany
  zh: "cn", // Chinese -> China
  cn: "cn",
  it: "it", // Italian -> Italy
  hi: "in", // Hindi -> India
  in: "in",
  en: "us", // English -> US
  us: "us",
  gb: "gb",
  uk: "gb",
  pt: "pt", // Portuguese
  br: "br",
  ru: "ru",
};

export function getFlagCdnUrl(code: string): string {
  const normalized = code.toLowerCase().trim();
  const countryCode = LANGUAGE_TO_COUNTRY[normalized] || normalized;
  return `https://flagcdn.com/w320/${countryCode}.png`;
}

export function FlagIcon({
  code,
  size = 44,
  flagEmoji,
  style,
}: FlagIconProps) {
  const [hasError, setHasError] = useState(false);
  const flagUrl = getFlagCdnUrl(code);
  const radius = size / 2;

  return (
    <View
      style={[
        styles.container,
        {
          width: size,
          height: size,
          borderRadius: radius,
        },
        style,
      ]}
    >
      {!hasError ? (
        <Image
          source={{ uri: flagUrl }}
          style={styles.image}
          resizeMode="cover"
          onError={() => setHasError(true)}
        />
      ) : (
        <View style={styles.fallback}>
          <Text style={{ fontSize: size * 0.52 }}>{flagEmoji || "🌐"}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    overflow: "hidden",
    position: "relative",
    backgroundColor: "#F3F4F6",
    borderWidth: 1,
    borderColor: "rgba(13, 19, 43, 0.08)",
    alignItems: "center",
    justifyContent: "center",
  },
  image: {
    width: "100%",
    height: "100%",
  },
  fallback: {
    width: "100%",
    height: "100%",
    alignItems: "center",
    justifyContent: "center",
  },
});
