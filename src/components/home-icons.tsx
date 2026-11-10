import React from "react";
import { StyleSheet, View } from "react-native";

interface IconProps {
  color?: string;
  size?: number;
}

/**
 * Clean Notification Bell Icon
 * Outline bell with curved body, rim, and clapper
 */
export function NotificationBellIcon({
  color = "#0D132B",
  size = 24,
}: IconProps) {
  return (
    <View style={[styles.center, { width: size, height: size }]}>
      {/* Top hanger loop */}
      <View
        style={{
          width: 5,
          height: 3,
          borderTopLeftRadius: 3,
          borderTopRightRadius: 3,
          borderWidth: 1.6,
          borderBottomWidth: 0,
          borderColor: color,
          marginBottom: -1,
        }}
      />
      {/* Bell body */}
      <View
        style={{
          width: 17,
          height: 14,
          borderWidth: 2,
          borderBottomWidth: 0,
          borderColor: color,
          borderTopLeftRadius: 8,
          borderTopRightRadius: 8,
          borderBottomLeftRadius: 2,
          borderBottomRightRadius: 2,
        }}
      />
      {/* Rim line */}
      <View
        style={{
          width: 20,
          height: 2,
          backgroundColor: color,
          borderRadius: 1,
        }}
      />
      {/* Clapper */}
      <View
        style={{
          width: 4,
          height: 2.5,
          backgroundColor: color,
          borderBottomLeftRadius: 2,
          borderBottomRightRadius: 2,
          marginTop: 0.5,
        }}
      />
    </View>
  );
}

/**
 * Open Book Icon for Lesson
 */
export function PlanBookIcon({ color = "#FFFFFF", size = 22 }: IconProps) {
  return (
    <View style={[styles.center, { width: size, height: size }]}>
      <View style={styles.row}>
        {/* Left page */}
        <View
          style={{
            width: 9,
            height: 13,
            backgroundColor: color,
            borderTopLeftRadius: 3,
            borderBottomLeftRadius: 3,
            borderTopRightRadius: 1,
            borderBottomRightRadius: 1,
            marginRight: 1.5,
          }}
        />
        {/* Right page */}
        <View
          style={{
            width: 9,
            height: 13,
            backgroundColor: color,
            borderTopRightRadius: 3,
            borderBottomRightRadius: 3,
            borderTopLeftRadius: 1,
            borderBottomLeftRadius: 1,
            marginLeft: 1.5,
          }}
        />
      </View>
    </View>
  );
}

/**
 * Headphones Icon for AI Conversation
 */
export function PlanHeadphonesIcon({
  color = "#FFFFFF",
  size = 24,
}: IconProps) {
  return (
    <View style={[styles.center, { width: size, height: size }]}>
      {/* Headband arch */}
      <View
        style={{
          width: 20,
          height: 15,
          borderTopLeftRadius: 10,
          borderTopRightRadius: 10,
          borderWidth: 2.2,
          borderBottomWidth: 0,
          borderColor: color,
        }}
      />
      {/* Ear cups */}
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          width: 22,
          marginTop: -6,
        }}
      >
        <View
          style={{
            width: 4.5,
            height: 9,
            borderRadius: 2.2,
            backgroundColor: color,
          }}
        />
        <View
          style={{
            width: 4.5,
            height: 9,
            borderRadius: 2.2,
            backgroundColor: color,
          }}
        />
      </View>
    </View>
  );
}

/**
 * Vocab Character / Ghost Icon for New Words
 */
export function PlanVocabIcon({
  color = "#FFFFFF",
  cutoutColor = "#F87171",
  size = 22,
}: IconProps & { cutoutColor?: string }) {
  return (
    <View style={[styles.center, { width: size, height: size }]}>
      {/* Body with rounded head */}
      <View
        style={{
          width: 18,
          height: 16,
          backgroundColor: color,
          borderTopLeftRadius: 9,
          borderTopRightRadius: 9,
          borderBottomLeftRadius: 3,
          borderBottomRightRadius: 3,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {/* Eyes */}
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            width: 10,
            marginTop: 1,
          }}
        >
          <View
            style={{
              width: 2.5,
              height: 2.5,
              borderRadius: 1.25,
              backgroundColor: cutoutColor,
            }}
          />
          <View
            style={{
              width: 2.5,
              height: 2.5,
              borderRadius: 1.25,
              backgroundColor: cutoutColor,
            }}
          />
        </View>
      </View>
    </View>
  );
}

/**
 * Solid Checkmark in Circle (Completed State)
 */
export function PlanCheckmarkIcon({
  bgColor = "#5B44E6",
  size = 24,
}: {
  bgColor?: string;
  size?: number;
}) {
  return (
    <View
      style={[
        styles.center,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: bgColor,
        },
      ]}
    >
      {/* Vector checkmark */}
      <View
        style={{
          width: 12,
          height: 7,
          borderLeftWidth: 2.2,
          borderBottomWidth: 2.2,
          borderColor: "#FFFFFF",
          transform: [{ rotate: "-45deg" }],
          marginTop: -2,
        }}
      />
    </View>
  );
}

/**
 * Pending Circle Outline (Incomplete State)
 */
export function PlanPendingCircle({
  size = 24,
  borderColor = "#9CA3AF",
}: {
  size?: number;
  borderColor?: string;
}) {
  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        borderWidth: 2,
        borderColor,
      }}
    />
  );
}

/**
 * Video Camera Icon for Video Call
 */
export function VideoCallIcon({ color = "#FFFFFF", size = 24 }: IconProps) {
  return (
    <View style={[styles.center, { width: size, height: size }]}>
      <View style={[styles.row, { alignItems: "center" }]}>
        {/* Main camera body */}
        <View
          style={{
            width: 16,
            height: 12,
            borderRadius: 3.5,
            backgroundColor: color,
          }}
        />
        {/* Lens triangle/trapezoid */}
        <View
          style={{
            width: 0,
            height: 0,
            borderTopWidth: 4.5,
            borderBottomWidth: 4.5,
            borderRightWidth: 6,
            borderLeftWidth: 0,
            borderTopColor: "transparent",
            borderBottomColor: "transparent",
            borderRightColor: color,
            borderLeftColor: "transparent",
            transform: [{ rotate: "180deg" }],
            marginLeft: 1.5,
          }}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  center: {
    alignItems: "center",
    justifyContent: "center",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
  },
});
