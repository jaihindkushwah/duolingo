import React, { useEffect, useRef, useState } from "react";
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useRouter } from "expo-router";

interface VerificationModalProps {
  visible: boolean;
  onClose: () => void;
  email?: string;
  onSuccess?: () => void;
}

export function VerificationModal({
  visible,
  onClose,
  email = "",
  onSuccess,
}: VerificationModalProps) {
  const [code, setCode] = useState("");
  const inputRef = useRef<React.ComponentRef<typeof TextInput>>(null);
  const router = useRouter();

  // Focus input when modal becomes visible
  useEffect(() => {
    if (visible) {
      const timer = setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [visible]);

  const handleClose = () => {
    setCode("");
    onClose();
  };

  // When 6th digit is entered, automatically navigate to home route (/)
  useEffect(() => {
    if (code.length === 6) {
      const timer = setTimeout(() => {
        onClose();
        if (onSuccess) {
          onSuccess();
        } else {
          router.replace("/");
        }
      }, 350);
      return () => clearTimeout(timer);
    }
  }, [code, onClose, onSuccess, router]);

  const handleChangeText = (text: string) => {
    // Only allow numbers, max 6 digits
    const cleaned = text.replace(/[^0-9]/g, "").slice(0, 6);
    setCode(cleaned);
  };

  const handleBoxPress = () => {
    inputRef.current?.focus();
  };

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="fade"
      statusBarTranslucent={true}
      onShow={() => {
        setCode("");
        inputRef.current?.focus();
      }}
      onRequestClose={handleClose}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "padding"}
        style={styles.keyboardAvoid}
      >
        <Pressable style={styles.backdrop} onPress={handleClose}>
          <Pressable
            style={styles.modalCard}
            onPress={(e) => e.stopPropagation()}
          >
            {/* CLOSE BUTTON */}
            <TouchableOpacity
              accessibilityLabel="Close verification modal"
              accessibilityRole="button"
              activeOpacity={0.7}
              onPress={handleClose}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
              style={styles.closeButton}
            >
              <Text style={styles.closeIcon}>✕</Text>
            </TouchableOpacity>

            {/* EMAIL ICON BADGE */}
            <View className="mb-4 h-14 w-14 items-center justify-center rounded-2xl bg-lingua-purple/10">
              <View style={styles.mailEnvelope}>
                <View style={styles.envelopeFlap} />
              </View>
            </View>

            {/* TITLE */}
            <Text className="font-poppins-bold text-center text-[22px] leading-[28px] text-text-primary">
              Verify your email
            </Text>

            {/* SUBTITLE */}
            <Text className="mt-2 text-center font-poppins text-[14px] leading-[22px] text-text-secondary">
              We have sent a 6-digit verification code to{"\n"}
              <Text className="font-poppins-semibold text-text-primary">
                {email || "your email"}
              </Text>
            </Text>

            {/* 6-DIGIT CODE BOXES */}
            <TouchableOpacity
              activeOpacity={1}
              onPress={handleBoxPress}
              className="my-6 w-full flex-row items-center justify-between"
            >
              {[0, 1, 2, 3, 4, 5].map((index) => {
                const digit = code[index] || "";
                const isCurrent = code.length === index;
                const isFilled = digit.length > 0;

                return (
                  <View
                    key={index}
                    style={[
                      styles.codeBox,
                      isCurrent && styles.codeBoxCurrent,
                      isFilled && styles.codeBoxFilled,
                    ]}
                  >
                    <Text style={styles.digitText}>{digit}</Text>
                    {isCurrent && !isFilled && (
                      <View style={styles.cursorIndicator} />
                    )}
                  </View>
                );
              })}
            </TouchableOpacity>

            {/* HIDDEN NUMBER PAD INPUT */}
            <TextInput
              ref={inputRef}
              value={code}
              onChangeText={handleChangeText}
              keyboardType="number-pad"
              maxLength={6}
              style={styles.hiddenInput}
              autoFocus={true}
              caretHidden={true}
            />

            {/* RESEND PROMPT */}
            <View className="mt-1 flex-row items-center justify-center">
              <Text className="font-poppins text-[13px] text-text-secondary">
                Didn&apos;t receive code?{" "}
              </Text>
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() => {
                  setCode("");
                  inputRef.current?.focus();
                }}
              >
                <Text className="font-poppins-semibold text-[13px] text-lingua-purple">
                  Resend
                </Text>
              </TouchableOpacity>
            </View>
          </Pressable>
        </Pressable>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  keyboardAvoid: {
    flex: 1,
  },
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(13, 19, 43, 0.48)",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  modalCard: {
    width: "100%",
    maxWidth: 350,
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    paddingHorizontal: 22,
    paddingTop: 26,
    paddingBottom: 24,
    alignItems: "center",
    shadowColor: "#0D132B",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 8,
    position: "relative",
  },
  closeButton: {
    position: "absolute",
    top: 16,
    right: 18,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "#F6F7FB",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 10,
  },
  closeIcon: {
    fontSize: 13,
    color: "#6B7280",
    fontWeight: "600",
  },
  mailEnvelope: {
    width: 24,
    height: 18,
    borderWidth: 2,
    borderColor: "#6C4EF5",
    borderRadius: 4,
    position: "relative",
    overflow: "hidden",
  },
  envelopeFlap: {
    position: "absolute",
    top: -2,
    left: 2,
    width: 16,
    height: 10,
    borderBottomWidth: 2,
    borderRightWidth: 2,
    borderColor: "#6C4EF5",
    transform: [{ rotate: "45deg" }],
  },
  codeBox: {
    width: 44,
    height: 52,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: "#E5E7EB",
    backgroundColor: "#F6F7FB",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  codeBoxCurrent: {
    borderColor: "#6C4EF5",
    backgroundColor: "#FFFFFF",
    shadowColor: "#6C4EF5",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 6,
    elevation: 2,
  },
  codeBoxFilled: {
    borderColor: "#6C4EF5",
    backgroundColor: "#FFFFFF",
  },
  digitText: {
    fontFamily: "Poppins-Bold",
    fontSize: 22,
    color: "#0D132B",
  },
  cursorIndicator: {
    position: "absolute",
    bottom: 10,
    width: 14,
    height: 2,
    borderRadius: 1,
    backgroundColor: "#6C4EF5",
  },
  hiddenInput: {
    position: "absolute",
    width: 1,
    height: 1,
    opacity: 0.01,
  },
});
