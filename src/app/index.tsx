import React, { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Image,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Redirect, useRouter } from "expo-router";
import { useAuth, useClerk, useUser } from "@clerk/expo";
import { images } from "@/constants/images";
import { useLanguageStore } from "@/store/language-store";
import { FlagIcon } from "@/components/flag-icon";

export default function Index() {
  const router = useRouter();
  const { isLoaded, isSignedIn } = useAuth();
  const { user } = useUser();
  const { signOut } = useClerk();
  const {
    selectedLanguage,
    selectedLanguageId,
    hasHydrated,
    clearLanguage,
  } = useLanguageStore();
  const [isSigningOut, setIsSigningOut] = useState(false);
  const [isClearingStorage, setIsClearingStorage] = useState(false);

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

  if (!selectedLanguageId || !selectedLanguage) {
    return <Redirect href="/language-select" />;
  }

  const currentLanguage = selectedLanguage;

  const displayName =
    user?.firstName ||
    user?.username ||
    user?.primaryEmailAddress?.emailAddress?.split("@")[0] ||
    "Learner";

  const email = user?.primaryEmailAddress?.emailAddress || "";

  const performSignOut = async () => {
    setIsSigningOut(true);
    try {
      await signOut();
      router.replace("/onboarding");
    } catch (err: unknown) {
      console.error("Sign out error:", err);
      const maybeError = err as { message?: string };
      if (Platform.OS === "web") {
        if (typeof window !== "undefined") {
          window.alert(maybeError?.message || "Failed to sign out.");
        }
      } else {
        Alert.alert("Error", maybeError?.message || "Failed to sign out.");
      }
    } finally {
      setIsSigningOut(false);
    }
  };

  const handleClearStorage = async () => {
    if (isClearingStorage) return;
    setIsClearingStorage(true);
    try {
      await clearLanguage();
      router.replace("/language-select");
    } catch (err: unknown) {
      console.error("Clear storage error:", err);
      const maybeError = err as { message?: string };
      if (Platform.OS === "web") {
        if (typeof window !== "undefined") {
          window.alert(maybeError?.message || "Failed to clear storage.");
        }
      } else {
        Alert.alert("Error", maybeError?.message || "Failed to clear storage.");
      }
    } finally {
      setIsClearingStorage(false);
    }
  };

  const handleSignOut = () => {
    if (isSigningOut) return;

    if (Platform.OS === "web") {
      const confirmed =
        typeof window !== "undefined"
          ? window.confirm("Are you sure you want to sign out?")
          : true;
      if (confirmed) {
        void performSignOut();
      }
    } else {
      Alert.alert("Sign Out", "Are you sure you want to sign out?", [
        { text: "Cancel", style: "cancel" },
        {
          text: "Sign Out",
          style: "destructive",
          onPress: () => {
            void performSignOut();
          },
        },
      ]);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* TOP BRAND, LANGUAGE & STREAK HEADER */}
        <View style={styles.headerRow}>
          <View style={styles.brandGroup}>
            <Image
              source={images.mascotLogo}
              style={styles.logoImage}
              resizeMode="contain"
            />
            <Text style={styles.brandTitle}>muolingo</Text>
          </View>

          {/* HEADER ACTIONS: LANGUAGE SELECTOR & STREAK BADGE */}
          <View style={styles.headerActions}>
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => router.push("/language-select")}
              style={styles.languagePill}
              accessibilityRole="button"
              accessibilityLabel={`Current language: ${currentLanguage.name}. Tap to change.`}
            >
              <FlagIcon
                code={currentLanguage.code}
                size={22}
                flagEmoji={currentLanguage.flagEmoji}
              />
              <Text style={styles.languagePillText}>{currentLanguage.name}</Text>
              <View style={styles.dropdownChevron} />
            </TouchableOpacity>

            {/* STREAK BADGE */}
            <View style={styles.streakBadge}>
              <Image
                source={images.streakFire}
                style={styles.streakIcon}
                resizeMode="contain"
              />
              <Text style={styles.streakText}>1 DAY</Text>
            </View>
          </View>
        </View>

        {/* USER PROFILE CARD */}
        <View style={styles.userCard}>
          <View style={styles.userInfoRow}>
            {/* AVATAR WITH GUARANTEED MARGIN */}
            <View style={styles.avatarWrapper}>
              {user?.imageUrl ? (
                <Image
                  source={{ uri: user.imageUrl }}
                  style={styles.avatarImage}
                  resizeMode="cover"
                />
              ) : (
                <View style={styles.avatarFallback}>
                  <Text style={styles.avatarInitial}>
                    {displayName.charAt(0).toUpperCase()}
                  </Text>
                </View>
              )}
            </View>

            {/* USER INFO COLUMN */}
            <View style={styles.userTextCol}>
              <Text style={styles.userGreeting}>Welcome back 👋</Text>
              <Text numberOfLines={1} style={styles.userName}>
                {displayName}
              </Text>
              {email ? (
                <Text numberOfLines={1} style={styles.userEmail}>
                  {email}
                </Text>
              ) : null}
            </View>
          </View>

          {/* DIVIDER */}
          <View style={styles.cardDivider} />

          {/* STATUS ROW */}
          <View style={styles.statusRow}>
            <View style={styles.statusLeft}>
              <View style={styles.statusDot} />
              <Text style={styles.statusText}>Clerk Authenticated</Text>
            </View>

            <View style={styles.sessionBadge}>
              <Text style={styles.sessionBadgeText}>Active Session</Text>
            </View>
          </View>
        </View>

        {/* CURRENT LANGUAGE SELECTION CARD / LINK */}
        <TouchableOpacity
          activeOpacity={0.88}
          onPress={() => router.push("/language-select")}
          style={styles.languageCard}
          accessibilityRole="button"
          accessibilityLabel={`Currently learning ${currentLanguage.name}. Tap to change language.`}
        >
          <View style={styles.languageCardLeft}>
            <FlagIcon
              code={currentLanguage.code}
              size={42}
              flagEmoji={currentLanguage.flagEmoji}
            />
            <View style={styles.languageCardTextCol}>
              <Text style={styles.languageCardLabel}>Learning Language</Text>
              <Text style={styles.languageCardName}>
                {currentLanguage.name}{" "}
                <Text style={styles.languageCardNative}>
                  ({currentLanguage.nativeName})
                </Text>
              </Text>
            </View>
          </View>

          <View style={styles.languageCardAction}>
            <Text style={styles.languageCardActionText}>Change</Text>
            <View style={styles.languageCardChevron} />
          </View>
        </TouchableOpacity>

        {/* HERO LEARNING & ACTIONS CARD */}
        <View style={styles.heroCard}>
          {/* MASCOT */}
          <Image
            source={images.mascotWelcome}
            style={styles.mascotImage}
            resizeMode="contain"
          />

          {/* HEADINGS */}
          <Text style={styles.heroTitle}>Ready for your next lesson?</Text>
          <Text style={styles.heroSubtitle}>
            Practice conversational skills with your personalized AI tutor.
          </Text>

          {/* PRIMARY ACTION WITH DEFINED MARGIN */}
          <TouchableOpacity
            activeOpacity={0.88}
            onPress={() => router.push("/language-select")}
            style={styles.primaryBtn}
            accessibilityRole="button"
            accessibilityLabel="Start Learning - Choose a language"
          >
            <Text style={styles.primaryBtnText}>Start Learning</Text>
          </TouchableOpacity>

          {/* SIGN OUT ACTION WITH SEPARATION MARGIN */}
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={handleSignOut}
            disabled={isSigningOut || isClearingStorage}
            style={styles.signOutBtn}
          >
            {isSigningOut ? (
              <ActivityIndicator size="small" color="#FF4D4F" />
            ) : (
              <Text style={styles.signOutBtnText}>Sign Out</Text>
            )}
          </TouchableOpacity>

          {/* CLEAR ASYNC STORAGE ACTION (FOR TESTING STATE) */}
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={handleClearStorage}
            disabled={isClearingStorage || isSigningOut}
            style={styles.clearStorageBtn}
            accessibilityRole="button"
            accessibilityLabel="Clear storage for testing"
          >
            {isClearingStorage ? (
              <ActivityIndicator size="small" color="#6B7280" />
            ) : (
              <Text style={styles.clearStorageBtnText}>Clear Storage (Test)</Text>
            )}
          </TouchableOpacity>
        </View>
      </ScrollView>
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
    backgroundColor: "#F8F9FD",
  },
  scrollContent: {
    paddingHorizontal: 22,
    paddingTop: 12,
    paddingBottom: 40,
    maxWidth: 520,
    width: "100%",
    alignSelf: "center",
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingTop: 6,
    paddingBottom: 16,
    marginBottom: 6,
  },
  brandGroup: {
    flexDirection: "row",
    alignItems: "center",
  },
  logoImage: {
    width: 36,
    height: 36,
  },
  brandTitle: {
    marginLeft: 10,
    fontFamily: "Poppins-Bold",
    fontSize: 24,
    color: "#0D132B",
  },
  headerActions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  languagePill: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 9999,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    backgroundColor: "#FFFFFF",
    paddingLeft: 4,
    paddingRight: 10,
    paddingVertical: 4,
    shadowColor: "#0D132B",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
  },
  languagePillText: {
    marginLeft: 6,
    fontFamily: "Poppins-SemiBold",
    fontSize: 12,
    color: "#0D132B",
  },
  dropdownChevron: {
    width: 6,
    height: 6,
    borderBottomWidth: 1.8,
    borderRightWidth: 1.8,
    borderColor: "#6B7280",
    transform: [{ rotate: "45deg" }],
    marginLeft: 6,
    marginBottom: 2,
  },
  streakBadge: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 9999,
    borderWidth: 1,
    borderColor: "rgba(255, 138, 0, 0.25)",
    backgroundColor: "rgba(255, 138, 0, 0.1)",
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  streakIcon: {
    width: 16,
    height: 16,
  },
  streakText: {
    marginLeft: 6,
    fontFamily: "Poppins-Bold",
    fontSize: 12,
    color: "#FF8A00",
  },
  userCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    padding: 20,
    marginBottom: 20,
    shadowColor: "#0D132B",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 2,
  },
  userInfoRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  avatarWrapper: {
    width: 58,
    height: 58,
    borderRadius: 29,
    marginRight: 16,
    overflow: "hidden",
    backgroundColor: "#F3EFFF",
  },
  avatarImage: {
    width: "100%",
    height: "100%",
  },
  avatarFallback: {
    width: "100%",
    height: "100%",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(108, 78, 245, 0.1)",
  },
  avatarInitial: {
    fontFamily: "Poppins-Bold",
    fontSize: 22,
    color: "#6C4EF5",
  },
  userTextCol: {
    flex: 1,
    justifyContent: "center",
  },
  userGreeting: {
    fontFamily: "Poppins-Medium",
    fontSize: 13,
    lineHeight: 18,
    color: "#6B7280",
    marginBottom: 2,
  },
  userName: {
    fontFamily: "Poppins-Bold",
    fontSize: 18,
    lineHeight: 24,
    color: "#0D132B",
    marginBottom: 2,
  },
  userEmail: {
    fontFamily: "Poppins-Regular",
    fontSize: 12,
    lineHeight: 16,
    color: "#6B7280",
  },
  cardDivider: {
    height: 1,
    backgroundColor: "#E5E7EB",
    marginTop: 16,
    marginBottom: 14,
  },
  statusRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  statusLeft: {
    flexDirection: "row",
    alignItems: "center",
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#21C16B",
    marginRight: 8,
  },
  statusText: {
    fontFamily: "Poppins-Medium",
    fontSize: 12,
    color: "#6B7280",
  },
  sessionBadge: {
    borderRadius: 9999,
    backgroundColor: "rgba(108, 78, 245, 0.1)",
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  sessionBadgeText: {
    fontFamily: "Poppins-SemiBold",
    fontSize: 11,
    color: "#6C4EF5",
  },
  languageCard: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    borderWidth: 1.2,
    borderColor: "#E5E7EB",
    paddingHorizontal: 16,
    paddingVertical: 14,
    marginBottom: 20,
    shadowColor: "#0D132B",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },
  languageCardLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  languageCardTextCol: {
    marginLeft: 14,
    flex: 1,
  },
  languageCardLabel: {
    fontFamily: "Poppins-Medium",
    fontSize: 12,
    lineHeight: 16,
    color: "#6B7280",
    marginBottom: 2,
  },
  languageCardName: {
    fontFamily: "Poppins-Bold",
    fontSize: 16,
    lineHeight: 22,
    color: "#0D132B",
  },
  languageCardNative: {
    fontFamily: "Poppins-Regular",
    fontSize: 14,
    color: "#6B7280",
  },
  languageCardAction: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(108, 78, 245, 0.08)",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 9999,
  },
  languageCardActionText: {
    fontFamily: "Poppins-SemiBold",
    fontSize: 12,
    color: "#6C4EF5",
    marginRight: 4,
  },
  languageCardChevron: {
    width: 6,
    height: 6,
    borderTopWidth: 1.8,
    borderRightWidth: 1.8,
    borderColor: "#6C4EF5",
    transform: [{ rotate: "45deg" }],
  },
  heroCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 24,
    alignItems: "center",
    marginBottom: 28,
    shadowColor: "#0D132B",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 2,
  },
  mascotImage: {
    width: 180,
    height: 145,
    marginBottom: 16,
  },
  heroTitle: {
    textAlign: "center",
    fontFamily: "Poppins-Bold",
    fontSize: 22,
    lineHeight: 28,
    color: "#0D132B",
    marginBottom: 8,
  },
  heroSubtitle: {
    textAlign: "center",
    fontFamily: "Poppins-Regular",
    fontSize: 14,
    lineHeight: 22,
    color: "#6B7280",
    paddingHorizontal: 8,
    marginBottom: 24,
  },
  primaryBtn: {
    width: "100%",
    height: 54,
    borderRadius: 16,
    backgroundColor: "#6C4EF5",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 14,
    shadowColor: "#6C4EF5",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.28,
    shadowRadius: 10,
    elevation: 4,
  },
  primaryBtnText: {
    fontFamily: "Poppins-SemiBold",
    fontSize: 16,
    color: "#FFFFFF",
  },
  signOutBtn: {
    width: "100%",
    height: 54,
    borderRadius: 16,
    backgroundColor: "rgba(255, 77, 79, 0.06)",
    borderWidth: 1,
    borderColor: "rgba(255, 77, 79, 0.25)",
    alignItems: "center",
    justifyContent: "center",
  },
  signOutBtnText: {
    fontFamily: "Poppins-SemiBold",
    fontSize: 15,
    color: "#FF4D4F",
  },
  clearStorageBtn: {
    width: "100%",
    height: 48,
    borderRadius: 16,
    backgroundColor: "#F3F4F6",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 12,
  },
  clearStorageBtnText: {
    fontFamily: "Poppins-Medium",
    fontSize: 14,
    color: "#4B5563",
  },
});
