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
import { useRouter } from "expo-router";
import { useClerk, useUser } from "@clerk/expo";
import { images } from "@/constants/images";
import { useLanguageStore } from "@/store/language-store";
import { FlagIcon } from "@/components/flag-icon";

export default function HomeScreen() {
  const router = useRouter();
  const { user } = useUser();
  const { signOut } = useClerk();
  const { selectedLanguage, clearLanguage } = useLanguageStore();

  const [isSigningOut, setIsSigningOut] = useState(false);
  const [isClearingStorage, setIsClearingStorage] = useState(false);

  const displayName =
    user?.firstName ||
    user?.username ||
    user?.primaryEmailAddress?.emailAddress?.split("@")[0] ||
    "Learner";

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
        {/* HEADER */}
        <View style={styles.headerRow}>
          <View style={styles.brandGroup}>
            <Image
              source={images.mascotLogo}
              style={styles.logoImage}
              resizeMode="contain"
            />
            <Text style={styles.brandTitle}>muolingo</Text>
          </View>

          {selectedLanguage && (
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => router.push("/language-select")}
              style={styles.languagePill}
              accessibilityRole="button"
              accessibilityLabel={`Current language: ${selectedLanguage.name}. Tap to change.`}
            >
              <FlagIcon
                code={selectedLanguage.code}
                size={22}
                flagEmoji={selectedLanguage.flagEmoji}
              />
              <Text style={styles.languagePillText}>{selectedLanguage.name}</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* PLACEHOLDER CARD */}
        <View style={styles.placeholderCard}>
          <Image
            source={images.mascotWelcome}
            style={styles.mascotImage}
            resizeMode="contain"
          />
          <Text style={styles.placeholderTitle}>Home Screen</Text>
          <Text style={styles.placeholderSubtitle}>
            Welcome, {displayName}! Full home screen UI will be built in the next step.
          </Text>

          {/* CLEAR ASYNC STORAGE (TEST BUTTON) */}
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
              <Text style={styles.clearStorageBtnText}>Clear Storage (Test State)</Text>
            )}
          </TouchableOpacity>

          {/* SIGN OUT BUTTON */}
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
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F8F9FD",
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 24,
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
  languagePill: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 9999,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    paddingVertical: 5,
    paddingHorizontal: 12,
    gap: 6,
  },
  languagePillText: {
    fontFamily: "Poppins-Medium",
    fontSize: 13,
    color: "#0D132B",
  },
  placeholderCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    paddingHorizontal: 20,
    paddingVertical: 28,
    alignItems: "center",
    marginTop: 10,
    shadowColor: "#0D132B",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 2,
  },
  mascotImage: {
    width: 140,
    height: 120,
    marginBottom: 16,
  },
  placeholderTitle: {
    fontFamily: "Poppins-Bold",
    fontSize: 22,
    color: "#0D132B",
    marginBottom: 8,
    textAlign: "center",
  },
  placeholderSubtitle: {
    fontFamily: "Poppins-Regular",
    fontSize: 14,
    lineHeight: 22,
    color: "#6B7280",
    textAlign: "center",
    marginBottom: 24,
    paddingHorizontal: 12,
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
    marginBottom: 12,
  },
  clearStorageBtnText: {
    fontFamily: "Poppins-Medium",
    fontSize: 14,
    color: "#4B5563",
  },
  signOutBtn: {
    width: "100%",
    height: 48,
    borderRadius: 16,
    backgroundColor: "rgba(255, 77, 79, 0.06)",
    borderWidth: 1,
    borderColor: "rgba(255, 77, 79, 0.25)",
    alignItems: "center",
    justifyContent: "center",
  },
  signOutBtnText: {
    fontFamily: "Poppins-SemiBold",
    fontSize: 14,
    color: "#FF4D4F",
  },
});
