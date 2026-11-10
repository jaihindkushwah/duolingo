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
  hasUnread = false,
}: IconProps & { hasUnread?: boolean }) {
  return (
    <View
      style={[
        styles.center,
        { width: size, height: size, position: "relative" },
      ]}
    >
      {/* Top hanger loop */}
      <View
        style={{
          width: 5,
          height: 3.5,
          borderTopLeftRadius: 3,
          borderTopRightRadius: 3,
          borderWidth: 1.8,
          borderBottomWidth: 0,
          borderColor: color,
          marginBottom: -1,
        }}
      />
      {/* Bell body */}
      <View
        style={{
          width: 17,
          height: 13,
          borderWidth: 1.9,
          borderBottomWidth: 0,
          borderColor: color,
          borderTopLeftRadius: 8.5,
          borderTopRightRadius: 8.5,
          borderBottomLeftRadius: 3,
          borderBottomRightRadius: 3,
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
          width: 4.5,
          height: 2.5,
          backgroundColor: color,
          borderBottomLeftRadius: 2.25,
          borderBottomRightRadius: 2.25,
          marginTop: 0.5,
        }}
      />
      {/* Optional unread notification dot */}
      {hasUnread && (
        <View
          style={{
            position: "absolute",
            top: 2,
            right: 2,
            width: 6,
            height: 6,
            borderRadius: 3,
            backgroundColor: "#FF4D4F",
          }}
        />
      )}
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
            width: 9.5,
            height: 14,
            backgroundColor: color,
            borderTopLeftRadius: 3.5,
            borderBottomLeftRadius: 3.5,
            borderTopRightRadius: 1,
            borderBottomRightRadius: 1,
            marginRight: 1,
          }}
        />
        {/* Right page */}
        <View
          style={{
            width: 9.5,
            height: 14,
            backgroundColor: color,
            borderTopRightRadius: 3.5,
            borderBottomRightRadius: 3.5,
            borderTopLeftRadius: 1,
            borderBottomLeftRadius: 1,
            marginLeft: 1,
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
          height: 14,
          borderTopLeftRadius: 10,
          borderTopRightRadius: 10,
          borderWidth: 2.2,
          borderBottomWidth: 0,
          borderColor: color,
        }}
      />
      {/* Ear cushions */}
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
 * Vocab Mascot Character Icon for New Words
 * Duolingo-style mascot silhouette with cute tufts, eyes, and beak
 */
export function PlanVocabIcon({
  color = "#FFFFFF",
  cutoutColor = "#F87171",
  size = 24,
}: IconProps & { cutoutColor?: string }) {
  return (
    <View style={[styles.center, { width: size, height: size }]}>
      {/* Ears / Feather tufts on top */}
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          width: 18,
          marginBottom: -3,
          zIndex: 1,
        }}
      >
        <View
          style={{
            width: 4.5,
            height: 4.5,
            backgroundColor: color,
            borderTopLeftRadius: 2.5,
            borderTopRightRadius: 2.5,
            transform: [{ rotate: "-15deg" }],
          }}
        />
        <View
          style={{
            width: 4.5,
            height: 4.5,
            backgroundColor: color,
            borderTopLeftRadius: 2.5,
            borderTopRightRadius: 2.5,
            transform: [{ rotate: "15deg" }],
          }}
        />
      </View>

      {/* Main Face / Body */}
      <View
        style={{
          width: 19,
          height: 15,
          backgroundColor: color,
          borderRadius: 7,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {/* Eyes Row */}
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            width: 10.5,
            marginTop: 0.5,
          }}
        >
          <View
            style={{
              width: 2.6,
              height: 2.6,
              borderRadius: 1.3,
              backgroundColor: cutoutColor,
            }}
          />
          <View
            style={{
              width: 2.6,
              height: 2.6,
              borderRadius: 1.3,
              backgroundColor: cutoutColor,
            }}
          />
        </View>

        {/* Beak / Mouth */}
        <View
          style={{
            width: 3.2,
            height: 1.6,
            backgroundColor: cutoutColor,
            borderRadius: 0.8,
            marginTop: 1.5,
          }}
        />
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
      <View
        style={{
          width: 6,
          height: 10,
          borderBottomWidth: 2.2,
          borderRightWidth: 2.2,
          borderColor: "#FFFFFF",
          transform: [{ rotate: "45deg" }],
          marginBottom: 2,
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
            width: 15,
            height: 11,
            borderRadius: 3,
            backgroundColor: color,
          }}
        />
        {/* Video lens with authentic trapezoid flare */}
        <View
          style={{
            width: 0,
            height: 5,
            borderTopWidth: 2.5,
            borderBottomWidth: 2.5,
            borderRightWidth: 5.5,
            borderLeftWidth: 0,
            borderTopColor: "transparent",
            borderBottomColor: "transparent",
            borderRightColor: color,
            borderLeftColor: "transparent",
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
