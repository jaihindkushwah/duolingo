import React, { useMemo, useState } from "react";
import {
  ActivityIndicator,
  Image,
  ImageStyle,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Redirect, useRouter } from "expo-router";
import { useAuth } from "@clerk/expo";
import { images } from "@/constants/images";
import { SUPPORTED_LANGUAGES } from "@/data/language";
import { useLanguageStore } from "@/store/language-store";
import { FlagIcon } from "@/components/flag-icon";
import { Language } from "@/types/learning";
import { posthog } from "@/lib/posthog";

function ChevronLeft() {
  return <View style={styles.backChevron} />;
}

function ChevronRight() {
  return <View style={styles.chevronRight} />;
}

function CheckmarkIcon() {
  return <View style={styles.checkmarkIcon} />;
}

function SearchIcon() {
  return (
    <View className="mr-2.5 h-[18px] w-[18px] items-center justify-center">
      <View className="h-[13px] w-[13px] rounded-full border-[1.8px] border-[#9CA3AF]" />
      <View style={styles.searchStem} />
    </View>
  );
}

export default function LanguageSelectScreen() {
  const router = useRouter();
  const { isLoaded, isSignedIn } = useAuth();
  const { selectedLanguageId, setSelectedLanguage, hasHydrated } =
    useLanguageStore();

  // Local selection state (allows user to preview and confirm)
  const [userSelectedId, setUserSelectedId] = useState<string | null>(null);
  const activeId = userSelectedId ?? selectedLanguageId ?? "es";
  const [searchQuery, setSearchQuery] = useState<string>("");

  const filteredLanguages = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) {
      return SUPPORTED_LANGUAGES;
    }
    return SUPPORTED_LANGUAGES.filter(
      (lang: Language) =>
        lang.name.toLowerCase().includes(query) ||
        lang.nativeName.toLowerCase().includes(query)
    );
  }, [searchQuery]);

  const handleBack = () => {
    if (!selectedLanguageId) {
      return;
    }
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/");
    }
  };

  const handleSelectLanguage = (langId: string) => {
    setUserSelectedId(langId);
  };

  const handleConfirmLanguage = () => {
    if (!activeId) return;
    setSelectedLanguage(activeId);
    posthog?.capture("language_selected", { language_id: activeId });
    router.replace("/");
  };

  if (!isLoaded || !hasHydrated) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#6C4EF5" />
        </View>
      </SafeAreaView>
    );
  }

  if (!isSignedIn) {
    return <Redirect href="/onboarding" />;
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={styles.keyboardContainer}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* HEADER ROW */}
          <View className="relative flex-row items-center justify-between pb-4 pt-1">
            {selectedLanguageId ? (
              <TouchableOpacity
                accessibilityLabel="Go back"
                accessibilityRole="button"
                activeOpacity={0.7}
                onPress={handleBack}
                hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
                className="h-9 w-9 items-center justify-center rounded-full"
              >
                <ChevronLeft />
              </TouchableOpacity>
            ) : (
              <View className="h-9 w-9" />
            )}

            <Text className="font-poppins-semibold text-[19px] text-text-primary">
              Choose a language
            </Text>

            {/* Spacer to keep title centered */}
            <View className="h-9 w-9" />
          </View>

          {/* SEARCH INPUT */}
          <View className="input-pill mb-5">
            <SearchIcon />
            <TextInput
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholder="Search languages"
              placeholderTextColor="#9CA3AF"
              style={styles.searchInput}
              returnKeyType="search"
              clearButtonMode="while-editing"
              autoCapitalize="none"
              autoCorrect={false}
            />
            {searchQuery.length > 0 && Platform.OS !== "ios" && (
              <TouchableOpacity
                onPress={() => setSearchQuery("")}
                hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                className="px-1.5"
              >
                <Text className="text-[14px] text-[#9CA3AF]">✕</Text>
              </TouchableOpacity>
            )}
          </View>

          {/* SECTION TITLE: POPULAR */}
          <View className="mb-3">
            <Text className="font-poppins-semibold text-[17px] text-text-primary">
              Popular
            </Text>
          </View>

          {/* LANGUAGE CARDS LIST */}
          <View className="gap-3">
            {filteredLanguages.map((language: Language) => {
              const isSelected = language.id === activeId;

              return (
                <TouchableOpacity
                  key={language.id}
                  activeOpacity={0.85}
                  onPress={() => handleSelectLanguage(language.id)}
                  className={`language-card ${
                    isSelected ? "language-card--selected" : "language-card--default"
                  }`}
                  style={isSelected ? styles.selectedCardShadow : undefined}
                  accessibilityRole="button"
                  accessibilityLabel={`${language.name}, ${language.totalLearners}`}
                  accessibilityState={{ selected: isSelected }}
                >
                  {/* Flag Icon from CDN */}
                  <View className="mr-3.5">
                    <FlagIcon
                      code={language.code}
                      size={44}
                      flagEmoji={language.flagEmoji}
                    />
                  </View>

                  {/* Language Info */}
                  <View className="flex-1 justify-center">
                    <Text className="font-poppins-semibold text-[16px] leading-[22px] text-text-primary">
                      {language.name}
                    </Text>
                    <Text className="mt-0.5 font-poppins text-[13px] leading-[18px] text-text-secondary">
                      {language.totalLearners}
                    </Text>
                  </View>

                  {/* Selection Indicator: Purple Circle with Checkmark OR Gray Chevron */}
                  <View className="w-7 items-center justify-center">
                    {isSelected ? (
                      <View className="h-6 w-6 items-center justify-center rounded-full bg-lingua-purple">
                        <CheckmarkIcon />
                      </View>
                    ) : (
                      <ChevronRight />
                    )}
                  </View>
                </TouchableOpacity>
              );
            })}

            {filteredLanguages.length === 0 && (
              <View className="items-center justify-center py-10">
                <Text className="font-poppins-medium text-[15px] text-text-secondary">
                  No languages found matching &ldquo;{searchQuery}&rdquo;
                </Text>
                <TouchableOpacity
                  onPress={() => setSearchQuery("")}
                  className="mt-3 rounded-full bg-lingua-purple/10 px-4 py-2"
                >
                  <Text className="font-poppins-semibold text-[13px] text-lingua-purple">
                    Clear Search
                  </Text>
                </TouchableOpacity>
              </View>
            )}
          </View>

          {/* CONFIRMATION BUTTON (Replaces "See all languages") */}
          <TouchableOpacity
            activeOpacity={0.88}
            onPress={handleConfirmLanguage}
            className="btn-primary mt-5 mb-2.5"
            style={styles.buttonShadow}
            accessibilityRole="button"
            accessibilityLabel="Continue with selected language"
          >
            <Text className="font-poppins-semibold text-[16px] text-white">
              Continue
            </Text>
          </TouchableOpacity>

          {/* EARTH ILLUSTRATION (assets/images/earth.png properly anchored at bottom) */}
          <View style={styles.earthContainer} pointerEvents="none">
            <Image
              source={images.earth}
              style={styles.earthImage as ImageStyle}
              resizeMode="contain"
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  safeArea: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  keyboardContainer: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 24,
    maxWidth: 520,
    width: "100%",
    alignSelf: "center",
  },
  backChevron: {
    width: 10,
    height: 10,
    borderTopWidth: 2.4,
    borderLeftWidth: 2.4,
    borderColor: "#0D132B",
    transform: [{ rotate: "-45deg" }],
    marginLeft: 3,
  },
  searchStem: {
    position: "absolute",
    bottom: 0,
    right: 0,
    width: 6,
    height: 1.8,
    backgroundColor: "#9CA3AF",
    borderRadius: 1,
    transform: [{ rotate: "45deg" }],
  },
  searchInput: {
    flex: 1,
    height: "100%",
    fontFamily: "Poppins-Regular",
    fontSize: 15,
    color: "#0D132B",
    paddingVertical: 0,
    marginVertical: 0,
    borderWidth: 0,
    // @ts-ignore - web outline reset
    outlineStyle: "none",
  },
  selectedCardShadow: {
    shadowColor: "#6C4EF5",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 2,
  },
  checkmarkIcon: {
    width: 6,
    height: 10,
    borderBottomWidth: 2.2,
    borderRightWidth: 2.2,
    borderColor: "#FFFFFF",
    transform: [{ rotate: "45deg" }],
    marginBottom: 2,
  },
  chevronRight: {
    width: 8,
    height: 8,
    borderTopWidth: 2,
    borderRightWidth: 2,
    borderColor: "#9CA3AF",
    transform: [{ rotate: "45deg" }],
    marginRight: 4,
  },
  buttonShadow: {
    shadowColor: "#6C4EF5",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.28,
    shadowRadius: 12,
    elevation: 4,
  },
  earthContainer: {
    width: "100%",
    height: 200,
    alignItems: "center",
    justifyContent: "flex-start",
    overflow: "hidden",
    marginTop: 10,
    marginBottom: 8,
  },
  earthImage: {
    width: 360,
    height: 360,
    marginTop: -55,
  },
});
