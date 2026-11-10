import React, { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Image,
  ImageStyle,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { useSignUp, useSSO } from "@clerk/expo";
import { images } from "@/constants/images";
import { VerificationModal } from "@/components/verification-modal";
import { getClerkErrorMessage } from "@/lib/clerk";
import { posthog } from "@/lib/posthog";

function Sparkle({
  color,
  size = 14,
  style,
}: {
  color: string;
  size?: number;
  style?: object;
}) {
  return (
    <View style={[styles.sparkleContainer, { width: size, height: size }, style]}>
      <View
        style={[
          styles.sparkleArm,
          {
            width: size * 0.36,
            height: size,
            borderRadius: size * 0.18,
            backgroundColor: color,
          },
        ]}
      />
      <View
        style={[
          styles.sparkleArm,
          {
            width: size,
            height: size * 0.36,
            borderRadius: size * 0.18,
            backgroundColor: color,
          },
        ]}
      />
    </View>
  );
}

function EyeToggle({ show, color = "#6B7280" }: { show: boolean; color?: string }) {
  return (
    <View style={styles.eyeContainer}>
      <View style={[styles.eyeOuter, { borderColor: color }]}>
        <View style={[styles.eyePupil, { backgroundColor: color }]} />
      </View>
      {show && <View style={[styles.eyeSlash, { backgroundColor: color }]} />}
    </View>
  );
}

function ChevronBack() {
  return <View style={styles.backChevron} />;
}

export default function SignUpScreen() {
  const router = useRouter();
  const { signUp, fetchStatus } = useSignUp();
  const { startSSOFlow } = useSSO();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isVerificationVisible, setIsVerificationVisible] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSocialLoading, setIsSocialLoading] = useState(false);

  const isBusy = isSubmitting || isSocialLoading || fetchStatus === "fetching";

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.push("/onboarding");
    }
  };

  const handleSignUp = async () => {
    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      Alert.alert("Email Required", "Please enter your email address.");
      return;
    }

    if (!password) {
      Alert.alert("Password Required", "Please enter a password.");
      return;
    }

    setIsSubmitting(true);
    try {
      const { error: signUpError } = await signUp.password({
        emailAddress: trimmedEmail,
        password,
      });

      if (signUpError) {
        Alert.alert("Sign Up Failed", getClerkErrorMessage(signUpError));
        return;
      }

      const { error: sendCodeError } =
        await signUp.verifications.sendEmailCode();
      if (sendCodeError) {
        Alert.alert("Verification Error", getClerkErrorMessage(sendCodeError));
        return;
      }

      setIsVerificationVisible(true);
    } catch (err: any) {
      Alert.alert("Sign Up Failed", getClerkErrorMessage(err));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleVerifyCode = async (code: string) => {
    const { error } = await signUp.verifications.verifyEmailCode({ code });
    if (error) {
      return { success: false, error: getClerkErrorMessage(error) };
    }

    if (signUp.status === "complete") {
      await signUp.finalize();
      posthog?.capture("sign_up_completed", { sign_up_method: "email_code" });
      return { success: true };
    }

    return {
      success: false,
      error: "Sign up incomplete. Additional steps required.",
    };
  };

  const handleResendCode = async () => {
    const { error } = await signUp.verifications.sendEmailCode();
    if (error) {
      return { success: false, error: getClerkErrorMessage(error) };
    }
    return { success: true };
  };

  const handleSocialAuth = async (provider: string) => {
    if (isBusy) return;

    if (provider === "Google") {
      setIsSocialLoading(true);
      try {
        const { createdSessionId, setActive } = await startSSOFlow({
          strategy: "oauth_google",
        });

        if (createdSessionId && setActive) {
          await setActive({ session: createdSessionId });
          posthog?.capture("sign_up_completed", { sign_up_method: "google" });
          router.replace("/");
        }
      } catch (err: any) {
        console.error("Google SSO error:", err);
        Alert.alert("Google Sign In", getClerkErrorMessage(err));
      } finally {
        setIsSocialLoading(false);
      }
    } else if (provider === "Facebook") {
      setIsSocialLoading(true);
      try {
        const { createdSessionId, setActive } = await startSSOFlow({
          strategy: "oauth_facebook",
        });

        if (createdSessionId && setActive) {
          await setActive({ session: createdSessionId });
          posthog?.capture("sign_up_completed", { sign_up_method: "facebook" });
          router.replace("/");
        }
      } catch (err: any) {
        console.error("Facebook SSO error:", err);
        Alert.alert(
          "Facebook Sign In",
          "Facebook authentication is not enabled on this Clerk instance. Please enable Facebook under Social connections in your Clerk Dashboard."
        );
      } finally {
        setIsSocialLoading(false);
      }
    } else if (provider === "Apple") {
      setIsSocialLoading(true);
      try {
        const { createdSessionId, setActive } = await startSSOFlow({
          strategy: "oauth_apple",
        });

        if (createdSessionId && setActive) {
          await setActive({ session: createdSessionId });
          posthog?.capture("sign_up_completed", { sign_up_method: "apple" });
          router.replace("/");
        }
      } catch (err: any) {
        console.error("Apple SSO error:", err);
        Alert.alert(
          "Apple Sign In",
          "Apple authentication is not enabled on this Clerk instance. Please enable Apple under Social connections in your Clerk Dashboard."
        );
      } finally {
        setIsSocialLoading(false);
      }
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View>
          {/* BACK BUTTON */}
          <TouchableOpacity
            accessibilityLabel="Go back"
            accessibilityRole="button"
            activeOpacity={0.7}
            onPress={handleBack}
            hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
            style={styles.backButton}
          >
            <ChevronBack />
          </TouchableOpacity>

          {/* HEADER TITLE & SUBTITLE */}
          <View className="mt-3">
            <Text className="font-poppins-bold text-[30px] leading-[38px] text-text-primary">
              Create your account
            </Text>
            <Text className="mt-1 font-poppins text-[15px] leading-[22px] text-text-secondary">
              Start your language journey today ✨
            </Text>
          </View>

          {/* MASCOT ILLUSTRATION WITH SPARKLES */}
          <View style={styles.mascotSection}>
            <Sparkle
              color="#F59E0B"
              size={14}
              style={{ position: "absolute", left: 34, top: 32 }}
            />
            <Sparkle
              color="#60A5FA"
              size={12}
              style={{ position: "absolute", right: 46, top: 36 }}
            />
            <Sparkle
              color="#F59E0B"
              size={14}
              style={{ position: "absolute", right: 30, top: 82 }}
            />

            <Image
              source={images.mascotAuth}
              style={styles.mascotImage as ImageStyle}
              resizeMode="contain"
            />
          </View>

          {/* EMAIL INPUT CARD */}
          <View className="input-card mb-3">
            <Text className="font-poppins-medium text-[12px] text-[#8E95A5]">
              Email
            </Text>
            <TextInput
              value={email}
              onChangeText={setEmail}
              placeholder="alex@gmail.com"
              placeholderTextColor="#8E95A5"
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              className="mt-0.5 font-poppins text-[15px] text-text-primary"
              style={styles.textInputStyle}
              editable={!isBusy}
            />
          </View>

          {/* PASSWORD INPUT CARD */}
          <View className="input-card mb-5 flex-row items-center justify-between">
            <View className="flex-1 pr-2">
              <Text className="font-poppins-medium text-[12px] text-[#8E95A5]">
                Password
              </Text>
              <TextInput
                value={password}
                onChangeText={setPassword}
                placeholder="•••••••••"
                placeholderTextColor="#8E95A5"
                secureTextEntry={!showPassword}
                autoCapitalize="none"
                autoCorrect={false}
                className="mt-0.5 font-poppins text-[15px] text-text-primary"
                style={styles.textInputStyle}
                editable={!isBusy}
              />
            </View>
            <TouchableOpacity
              activeOpacity={0.7}
              accessibilityRole="button"
              accessibilityLabel={showPassword ? "Hide password" : "Show password"}
              onPress={() => setShowPassword((prev) => !prev)}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            >
              <EyeToggle show={!showPassword} />
            </TouchableOpacity>
          </View>

          {/* MAIN SIGN UP BUTTON */}
          <TouchableOpacity
            activeOpacity={0.88}
            onPress={handleSignUp}
            disabled={isBusy}
            style={[styles.buttonShadow, isBusy && styles.buttonDisabled]}
            className="mb-5 h-14 w-full items-center justify-center rounded-2xl bg-lingua-purple"
          >
            {isSubmitting ? (
              <ActivityIndicator size="small" color="#FFFFFF" />
            ) : (
              <Text className="font-poppins-semibold text-[17px] text-white">
                Sign Up
              </Text>
            )}
          </TouchableOpacity>

          {/* DIVIDER */}
          <View className="mb-5 flex-row items-center">
            <View className="h-[1px] flex-1 bg-border" />
            <Text className="px-3 font-poppins text-[13px] text-text-secondary">
              or continue with
            </Text>
            <View className="h-[1px] flex-1 bg-border" />
          </View>

          {/* SOCIAL AUTH BUTTONS */}
          <View className="gap-3">
            {/* Google */}
            <TouchableOpacity
              activeOpacity={0.85}
              onPress={() => handleSocialAuth("Google")}
              disabled={isBusy}
              className="relative h-14 w-full flex-row items-center justify-center rounded-2xl border border-border bg-white px-4"
            >
              <Image
                source={images.googleIcon}
                style={styles.socialIcon as ImageStyle}
                resizeMode="contain"
              />
              <Text className="font-poppins-medium text-[15px] text-text-primary">
                Continue with Google
              </Text>
            </TouchableOpacity>

            {/* Facebook */}
            <TouchableOpacity
              activeOpacity={0.85}
              onPress={() => handleSocialAuth("Facebook")}
              disabled={isBusy}
              className="relative h-14 w-full flex-row items-center justify-center rounded-2xl border border-border bg-white px-4"
            >
              <Image
                source={images.facebookIcon}
                style={styles.socialIcon as ImageStyle}
                resizeMode="contain"
              />
              <Text className="font-poppins-medium text-[15px] text-text-primary">
                Continue with Facebook
              </Text>
            </TouchableOpacity>

            {/* Apple */}
            <TouchableOpacity
              activeOpacity={0.85}
              onPress={() => handleSocialAuth("Apple")}
              disabled={isBusy}
              className="relative h-14 w-full flex-row items-center justify-center rounded-2xl border border-border bg-white px-4"
            >
              <Image
                source={images.appleIcon}
                style={styles.socialIcon as ImageStyle}
                resizeMode="contain"
              />
              <Text className="font-poppins-medium text-[15px] text-text-primary">
                Continue with Apple
              </Text>
            </TouchableOpacity>
          </View>

          {/* CLERK BOT PROTECTION MOUNT POINT */}
          <View nativeID="clerk-captcha" />
        </View>

        {/* FOOTER */}
        <View className="mt-8 flex-row items-center justify-center pb-2">
          <Text className="font-poppins text-[14px] text-text-secondary">
            Already have an account?{" "}
          </Text>
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={() => router.push("/sign-in")}
            disabled={isBusy}
          >
            <Text className="font-poppins-semibold text-[14px] text-lingua-purple">
              Log in
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* VERIFICATION MODAL */}
      <VerificationModal
        visible={isVerificationVisible}
        onClose={() => setIsVerificationVisible(false)}
        email={email}
        onVerify={handleVerifyCode}
        onResend={handleResendCode}
        onSuccess={() => router.replace("/")}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: "space-between",
    paddingHorizontal: 24,
    paddingTop: 8,
    paddingBottom: 24,
  },
  backButton: {
    width: 36,
    height: 36,
    justifyContent: "center",
    alignItems: "flex-start",
  },
  backChevron: {
    width: 12,
    height: 12,
    borderTopWidth: 2.4,
    borderLeftWidth: 2.4,
    borderColor: "#0D132B",
    transform: [{ rotate: "-45deg" }],
    marginLeft: 2,
  },
  mascotSection: {
    position: "relative",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 6,
    marginBottom: -4,
  },
  mascotImage: {
    width: 170,
    height: 140,
  },
  sparkleContainer: {
    alignItems: "center",
    justifyContent: "center",
  },
  sparkleArm: {
    position: "absolute",
  },
  textInputStyle: {
    height: 28,
    paddingVertical: 0,
    marginVertical: 0,
    paddingHorizontal: 0,
    borderWidth: 0,
    // @ts-ignore - web outline reset
    outlineStyle: "none",
  },
  buttonShadow: {
    shadowColor: "#6C4EF5",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.28,
    shadowRadius: 14,
    elevation: 4,
  },
  buttonDisabled: {
    opacity: 0.7,
  },
  socialIcon: {
    position: "absolute",
    left: 20,
    width: 22,
    height: 22,
  },
  eyeContainer: {
    width: 24,
    height: 24,
    alignItems: "center",
    justifyContent: "center",
  },
  eyeOuter: {
    width: 20,
    height: 13,
    borderWidth: 1.8,
    borderRadius: 9,
    alignItems: "center",
    justifyContent: "center",
  },
  eyePupil: {
    width: 5.5,
    height: 5.5,
    borderRadius: 2.75,
  },
  eyeSlash: {
    position: "absolute",
    width: 20,
    height: 1.8,
    borderRadius: 1,
    transform: [{ rotate: "-45deg" }],
  },
});
