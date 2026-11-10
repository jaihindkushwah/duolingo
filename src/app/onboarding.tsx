import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Redirect, useRouter } from "expo-router";
import { useAuth } from "@clerk/expo";
import { images } from "@/constants/images";
import { posthog } from "@/lib/posthog";
import { posthogLog } from "@/lib/posthog-logger";

export default function OnboardingScreen() {
  const router = useRouter();
  const { isLoaded, isSignedIn } = useAuth();

  if (!isLoaded) {
    return null;
  }

  if (isSignedIn) {
    return <Redirect href="/" />;
  }

  const handleGetStarted = () => {
    posthog?.capture("onboarding_started");
    posthogLog.onboardingStarted();
    router.push("/sign-up");
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View className="flex-1 justify-between bg-white px-7 pb-6 pt-3">
        {/* TOP BRAND HEADER */}
        <View className="flex-row items-center justify-center gap-2.5 pt-1">
          <Image
            source={images.mascotLogo}
            style={styles.logoImage}
            resizeMode="contain"
          />
          <Text className="font-poppins-bold text-[30px] leading-[36px] text-text-primary">
            muolingo
          </Text>
        </View>

        {/* HERO TITLE & SUBTITLE */}
        <View className="mt-6">
          <Text className="font-poppins-bold text-[32px] leading-[40px] text-text-primary">
            Your AI language{"\n"}
            <Text className="text-lingua-purple">teacher</Text>.
          </Text>
          <Text className="mt-3 font-poppins text-[15px] leading-[24px] text-text-secondary">
            Real conversations, personalized{"\n"}lessons, anytime, anywhere.
          </Text>
        </View>

        {/* MASCOT & SPEECH BUBBLES */}
        <View className="relative my-auto items-center justify-center py-4">
          {/* Bubble 1: Hello! (Top Left) */}
          <View
            style={[styles.bubbleShadow, styles.helloBubble]}
            className="absolute rounded-2xl bg-[#EEF5FC] px-4 py-2.5"
          >
            <Text className="font-poppins-medium text-[15px] text-text-primary">
              Hello!
            </Text>
            <View style={styles.helloTail} />
          </View>

          {/* Bubble 2: ¡Hola! (Top Right) */}
          <View
            style={[styles.bubbleShadow, styles.holaBubble]}
            className="absolute rounded-2xl bg-[#F3EFFF] px-4 py-2.5"
          >
            <Text className="font-poppins-medium text-[15px] text-lingua-purple">
              ¡Hola!
            </Text>
            <View style={styles.holaTail} />
          </View>

          {/* Bubble 3: 你好! (Mid Right) */}
          <View
            style={[styles.bubbleShadow, styles.nihaoBubble]}
            className="absolute rounded-2xl bg-[#FDF3EE] px-4 py-2.5"
          >
            <Text className="font-poppins-medium text-[16px] text-[#E54528]">
              你好!
            </Text>
            <View style={styles.nihaoTail} />
          </View>

          {/* Mascot Fox Image */}
          <Image
            source={images.mascotWelcome}
            style={styles.mascotImage}
            resizeMode="contain"
          />

          {/* Soft Ground Shadow under feet */}
          <View style={styles.mascotShadow} />
        </View>

        {/* BOTTOM ACTION BUTTON */}
        <View className="pt-2">
          <TouchableOpacity
            activeOpacity={0.88}
            onPress={handleGetStarted}
            style={styles.buttonShadow}
            className="relative h-14 w-full flex-row items-center justify-center rounded-2xl bg-lingua-purple px-6"
          >
            <Text className="font-poppins-semibold text-[17px] text-white">
              Get Started
            </Text>
            <View style={styles.chevronIcon} />
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  logoImage: {
    width: 38,
    height: 38,
  },
  mascotImage: {
    width: 270,
    height: 270,
  },
  mascotShadow: {
    width: 180,
    height: 12,
    borderRadius: 9999,
    backgroundColor: "rgba(13, 19, 43, 0.05)",
    marginTop: -4,
  },
  helloBubble: {
    top: 24,
    left: 4,
    zIndex: 10,
  },
  helloTail: {
    position: "absolute",
    bottom: -4,
    right: 14,
    width: 10,
    height: 10,
    backgroundColor: "#EEF5FC",
    transform: [{ rotate: "45deg" }],
  },
  holaBubble: {
    top: 6,
    right: 18,
    zIndex: 10,
  },
  holaTail: {
    position: "absolute",
    bottom: -4,
    left: 14,
    width: 10,
    height: 10,
    backgroundColor: "#F3EFFF",
    transform: [{ rotate: "45deg" }],
  },
  nihaoBubble: {
    top: 100,
    right: 0,
    zIndex: 10,
  },
  nihaoTail: {
    position: "absolute",
    bottom: -4,
    left: 14,
    width: 10,
    height: 10,
    backgroundColor: "#FDF3EE",
    transform: [{ rotate: "45deg" }],
  },
  bubbleShadow: {
    shadowColor: "#0D132B",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  buttonShadow: {
    shadowColor: "#6C4EF5",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.28,
    shadowRadius: 14,
    elevation: 5,
  },
  chevronIcon: {
    position: "absolute",
    right: 24,
    width: 10,
    height: 10,
    borderTopWidth: 2.5,
    borderRightWidth: 2.5,
    borderColor: "#FFFFFF",
    transform: [{ rotate: "45deg" }],
  },
});
