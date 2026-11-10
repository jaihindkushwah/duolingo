import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Link, Redirect } from "expo-router";
import { useAuth } from "@clerk/expo";
import { images } from "@/constants/images";

export default function Index() {
  const { isLoaded, isSignedIn } = useAuth();

  if (!isLoaded) {
    return null;
  }

  if (!isSignedIn) {
    return <Redirect href="/onboarding" />;
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* SCREENS NAVIGATION */}
        <View className="mb-6 rounded-2xl border border-lingua-purple/20 bg-white p-5 shadow-sm">
          <Text className="font-poppins-bold text-xs uppercase tracking-wider text-lingua-purple">
            Navigation
          </Text>
          <View className="mt-3 gap-2.5">
            <Link href="/onboarding" asChild>
              <TouchableOpacity
                activeOpacity={0.85}
                className="flex-row items-center justify-between rounded-xl bg-lingua-purple px-4 py-3.5 shadow-sm"
              >
                <View className="flex-row items-center gap-3">
                  <Image
                    source={images.mascotLogo}
                    style={styles.navLogo}
                    resizeMode="contain"
                  />
                  <View>
                    <Text className="font-poppins-bold text-[15px] text-white">
                      Onboarding Screen
                    </Text>
                    <Text className="font-poppins text-xs text-white/80">
                      Open the welcome onboarding experience
                    </Text>
                  </View>
                </View>
                <View style={styles.navChevron} />
              </TouchableOpacity>
            </Link>

            <Link href="/sign-up" asChild>
              <TouchableOpacity
                activeOpacity={0.85}
                className="flex-row items-center justify-between rounded-xl border border-lingua-purple/20 bg-lingua-purple/5 px-4 py-3.5"
              >
                <View className="flex-row items-center gap-3">
                  <Image
                    source={images.mascotAuth}
                    style={styles.navLogo}
                    resizeMode="contain"
                  />
                  <View>
                    <Text className="font-poppins-bold text-[15px] text-text-primary">
                      Sign Up Screen
                    </Text>
                    <Text className="font-poppins text-xs text-text-secondary">
                      Create account with email & social auth
                    </Text>
                  </View>
                </View>
                <View style={[styles.navChevron, { borderColor: "#6C4EF5" }]} />
              </TouchableOpacity>
            </Link>

            <Link href="/sign-in" asChild>
              <TouchableOpacity
                activeOpacity={0.85}
                className="flex-row items-center justify-between rounded-xl border border-lingua-purple/20 bg-lingua-purple/5 px-4 py-3.5"
              >
                <View className="flex-row items-center gap-3">
                  <Image
                    source={images.mascotAuth}
                    style={styles.navLogo}
                    resizeMode="contain"
                  />
                  <View>
                    <Text className="font-poppins-bold text-[15px] text-text-primary">
                      Sign In Screen
                    </Text>
                    <Text className="font-poppins text-xs text-text-secondary">
                      Sign in with email code & social auth
                    </Text>
                  </View>
                </View>
                <View style={[styles.navChevron, { borderColor: "#6C4EF5" }]} />
              </TouchableOpacity>
            </Link>
          </View>
        </View>

        {/* BRAND SECTION */}
        <View className="mb-6 rounded-2xl border border-border bg-white p-6 shadow-sm">
          <Text className="font-poppins-bold text-xs uppercase tracking-wider text-lingua-purple">
            Brand
          </Text>
          <View className="mt-4 flex-row items-center gap-3">
            <Image
              source={images.mascotLogo}
              style={styles.logoImage}
              resizeMode="contain"
            />
            <Text className="font-poppins-bold text-3xl text-text-primary">
              lingua
            </Text>
          </View>
        </View>

        {/* COLORS SECTION */}
        <View className="mb-6 rounded-2xl border border-border bg-white p-6 shadow-sm">
          <Text className="font-poppins-bold text-xs uppercase tracking-wider text-lingua-purple">
            Colors
          </Text>

          {/* Primary Colors */}
          <Text className="mt-4 font-poppins-semibold text-sm text-text-secondary">
            PRIMARY
          </Text>
          <View className="mt-3 flex-row flex-wrap gap-3">
            <View className="items-center">
              <View className="h-16 w-16 rounded-2xl bg-lingua-purple shadow-sm" />
              <Text className="mt-2 text-center font-poppins-medium text-[11px] text-text-primary">
                LINGUA PURPLE
              </Text>
              <Text className="text-center font-poppins text-[10px] text-text-secondary">
                #6C4EF5
              </Text>
            </View>

            <View className="items-center">
              <View className="h-16 w-16 rounded-2xl bg-lingua-deep-purple shadow-sm" />
              <Text className="mt-2 text-center font-poppins-medium text-[11px] text-text-primary">
                LINGUA DEEP PURPLE
              </Text>
              <Text className="text-center font-poppins text-[10px] text-text-secondary">
                #5B3BF6
              </Text>
            </View>

            <View className="items-center">
              <View className="h-16 w-16 rounded-2xl bg-lingua-blue shadow-sm" />
              <Text className="mt-2 text-center font-poppins-medium text-[11px] text-text-primary">
                LINGUA BLUE
              </Text>
              <Text className="text-center font-poppins text-[10px] text-text-secondary">
                #4D8BFF
              </Text>
            </View>

            <View className="items-center">
              <View className="h-16 w-16 rounded-2xl bg-lingua-green shadow-sm" />
              <Text className="mt-2 text-center font-poppins-medium text-[11px] text-text-primary">
                LINGUA GREEN
              </Text>
              <Text className="text-center font-poppins text-[10px] text-text-secondary">
                #21C16B
              </Text>
            </View>
          </View>

          {/* Semantic Colors */}
          <Text className="mt-6 font-poppins-semibold text-sm text-text-secondary">
            SEMANTIC
          </Text>
          <View className="mt-3 flex-row flex-wrap gap-3">
            <View className="items-center">
              <View className="h-14 w-14 rounded-2xl bg-success" />
              <Text className="mt-2 text-center font-poppins-medium text-[11px] text-text-primary">
                SUCCESS
              </Text>
              <Text className="text-center font-poppins text-[10px] text-text-secondary">
                #21C16B
              </Text>
            </View>

            <View className="items-center">
              <View className="h-14 w-14 rounded-2xl bg-warning" />
              <Text className="mt-2 text-center font-poppins-medium text-[11px] text-text-primary">
                WARNING
              </Text>
              <Text className="text-center font-poppins text-[10px] text-text-secondary">
                #FFC800
              </Text>
            </View>

            <View className="items-center">
              <View className="h-14 w-14 rounded-2xl bg-streak" />
              <Text className="mt-2 text-center font-poppins-medium text-[11px] text-text-primary">
                STREAK
              </Text>
              <Text className="text-center font-poppins text-[10px] text-text-secondary">
                #FF8A00
              </Text>
            </View>

            <View className="items-center">
              <View className="h-14 w-14 rounded-2xl bg-error" />
              <Text className="mt-2 text-center font-poppins-medium text-[11px] text-text-primary">
                ERROR
              </Text>
              <Text className="text-center font-poppins text-[10px] text-text-secondary">
                #FF4D4F
              </Text>
            </View>

            <View className="items-center">
              <View className="h-14 w-14 rounded-2xl bg-info" />
              <Text className="mt-2 text-center font-poppins-medium text-[11px] text-text-primary">
                INFO
              </Text>
              <Text className="text-center font-poppins text-[10px] text-text-secondary">
                #4D8BFF
              </Text>
            </View>
          </View>

          {/* Neutrals */}
          <Text className="mt-6 font-poppins-semibold text-sm text-text-secondary">
            NEUTRALS
          </Text>
          <View className="mt-3 flex-row flex-wrap gap-3">
            <View className="items-center">
              <View className="h-12 w-12 rounded-xl bg-text-primary" />
              <Text className="mt-1 text-center font-poppins-medium text-[10px] text-text-primary">
                TEXT PRIMARY
              </Text>
              <Text className="text-center font-poppins text-[9px] text-text-secondary">
                #0D132B
              </Text>
            </View>

            <View className="items-center">
              <View className="h-12 w-12 rounded-xl bg-text-secondary" />
              <Text className="mt-1 text-center font-poppins-medium text-[10px] text-text-primary">
                TEXT SECONDARY
              </Text>
              <Text className="text-center font-poppins text-[9px] text-text-secondary">
                #6B7280
              </Text>
            </View>

            <View className="items-center">
              <View className="h-12 w-12 rounded-xl border border-border bg-border" />
              <Text className="mt-1 text-center font-poppins-medium text-[10px] text-text-primary">
                BORDER
              </Text>
              <Text className="text-center font-poppins text-[9px] text-text-secondary">
                #E5E7EB
              </Text>
            </View>

            <View className="items-center">
              <View className="h-12 w-12 rounded-xl border border-border bg-surface" />
              <Text className="mt-1 text-center font-poppins-medium text-[10px] text-text-primary">
                SURFACE
              </Text>
              <Text className="text-center font-poppins text-[9px] text-text-secondary">
                #F6F7FB
              </Text>
            </View>

            <View className="items-center">
              <View className="h-12 w-12 rounded-xl border border-border bg-white" />
              <Text className="mt-1 text-center font-poppins-medium text-[10px] text-text-primary">
                BACKGROUND
              </Text>
              <Text className="text-center font-poppins text-[9px] text-text-secondary">
                #FFFFFF
              </Text>
            </View>
          </View>
        </View>

        {/* TYPOGRAPHY SECTION */}
        <View className="mb-6 rounded-2xl border border-border bg-white p-6 shadow-sm">
          <Text className="font-poppins-bold text-xs uppercase tracking-wider text-lingua-purple">
            Typography
          </Text>

          <Text className="mt-4 font-poppins-semibold text-sm text-text-secondary">
            FONT FAMILY
          </Text>
          <Text className="mt-1 font-poppins-bold text-4xl text-text-primary">
            Poppins
          </Text>
          <Text className="mt-2 body-md text-text-secondary">
            Poppins is a modern, geometric sans-serif typeface that provides
            excellent readability and a friendly personality.
          </Text>

          <View className="mt-6 gap-4">
            <View className="border-b border-border pb-3">
              <Text className="h1">H1 - Screen Title (32px)</Text>
              <Text className="font-poppins text-xs text-text-secondary">
                Page / Screen Title • Bold • line-height 1.2
              </Text>
            </View>

            <View className="border-b border-border pb-3">
              <Text className="h2">H2 - Section Title (24px)</Text>
              <Text className="font-poppins text-xs text-text-secondary">
                Section Title • SemiBold • line-height 1.3
              </Text>
            </View>

            <View className="border-b border-border pb-3">
              <Text className="h3">H3 - Card Title (20px)</Text>
              <Text className="font-poppins text-xs text-text-secondary">
                Card / Module Title • SemiBold • line-height 1.3
              </Text>
            </View>

            <View className="border-b border-border pb-3">
              <Text className="h4">H4 - Subheading (16px)</Text>
              <Text className="font-poppins text-xs text-text-secondary">
                Subheading • Medium • line-height 1.4
              </Text>
            </View>

            <View className="border-b border-border pb-3">
              <Text className="body-large">
                Body Large - Important content (16px)
              </Text>
              <Text className="font-poppins text-xs text-text-secondary">
                Important content • Regular • line-height 1.6
              </Text>
            </View>

            <View className="border-b border-border pb-3">
              <Text className="body-medium">
                Body Medium - Standard text for reading (14px)
              </Text>
              <Text className="font-poppins text-xs text-text-secondary">
                Body text • Regular • line-height 1.6
              </Text>
            </View>

            <View className="border-b border-border pb-3">
              <Text className="body-small">
                Body Small - Supporting text and notes (13px)
              </Text>
              <Text className="font-poppins text-xs text-text-secondary">
                Supporting text • Regular • line-height 1.6
              </Text>
            </View>

            <View>
              <Text className="caption">
                CAPTION - LABELS & META TEXT (11PX)
              </Text>
              <Text className="font-poppins text-xs text-text-secondary">
                Labels, meta text • Regular • line-height 1.4
              </Text>
            </View>
          </View>
        </View>

        {/* REUSABLE BEM UTILITIES PREVIEW */}
        <View className="card mb-6">
          <Text className="h3">BEM Utility Classes</Text>
          <Text className="mt-1 body-md text-text-secondary">
            Testing .card, .badge, and .badge--streak utilities.
          </Text>

          <View className="mt-4 flex-row items-center gap-3">
            <View className="badge badge--streak">
              <Image
                source={images.streakFire}
                style={styles.streakIcon}
                resizeMode="contain"
              />
              <Text className="ml-1 font-poppins-bold text-xs text-streak">
                7 DAY STREAK
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F6F7FB",
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 40,
  },
  logoImage: {
    width: 48,
    height: 48,
  },
  navLogo: {
    width: 36,
    height: 36,
  },
  navChevron: {
    width: 8,
    height: 8,
    borderTopWidth: 2,
    borderRightWidth: 2,
    borderColor: "#FFFFFF",
    transform: [{ rotate: "45deg" }],
    marginRight: 4,
  },
  streakIcon: {
    width: 16,
    height: 16,
  },
});
