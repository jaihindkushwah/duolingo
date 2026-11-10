import React from "react";
import { StyleSheet, View } from "react-native";

interface IconProps {
  color?: string;
  size?: number;
}

/**
 * Green circle with white checkmark for completed lessons.
 * Matches design: filled green circle with crisp white angled checkmark.
 */
export function CompletedCheckCircle({ size = 26 }: { size?: number }) {
  return (
    <View
      style={[
        styles.center,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: "#22C55E",
        },
      ]}
    >
      <View
        style={{
          width: size * 0.28,
          height: size * 0.48,
          borderBottomWidth: 2.4,
          borderRightWidth: 2.4,
          borderColor: "#FFFFFF",
          transform: [{ rotate: "45deg" }],
          marginBottom: 2,
        }}
      />
    </View>
  );
}

/**
 * Clean outline lock icon for future/locked lessons.
 * Shackle on top with rounded arched top, rectangular body with keyhole.
 */
export function LessonLockIcon({
  color = "#6366F1",
  size = 22,
}: IconProps) {
  const bodyWidth = size * 0.8;
  const bodyHeight = size * 0.6;
  const shackleWidth = size * 0.52;
  const shackleHeight = size * 0.44;

  return (
    <View style={[styles.center, { width: size, height: size }]}>
      {/* Shackle arch */}
      <View
        style={{
          width: shackleWidth,
          height: shackleHeight,
          borderTopLeftRadius: shackleWidth / 2,
          borderTopRightRadius: shackleWidth / 2,
          borderWidth: 1.8,
          borderBottomWidth: 0,
          borderColor: color,
          marginBottom: -1,
        }}
      />
      {/* Lock body */}
      <View
        style={{
          width: bodyWidth,
          height: bodyHeight,
          borderRadius: 4.5,
          borderWidth: 1.8,
          borderColor: color,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {/* Keyhole dot */}
        <View
          style={{
            width: 2.6,
            height: 2.6,
            borderRadius: 1.3,
            backgroundColor: color,
            marginBottom: 1,
          }}
        />
        {/* Keyhole stem */}
        <View
          style={{
            width: 1.5,
            height: 2.5,
            backgroundColor: color,
          }}
        />
      </View>
    </View>
  );
}

/**
 * Top left chevron `<` navigation arrow.
 */
export function ChevronLeftIcon({
  color = "#0D132B",
  size = 22,
}: IconProps) {
  const armSize = size * 0.45;
  return (
    <View style={[styles.center, { width: size, height: size }]}>
      <View
        style={{
          width: armSize,
          height: armSize,
          borderLeftWidth: 2.6,
          borderBottomWidth: 2.6,
          borderColor: color,
          borderRadius: 1.5,
          transform: [{ rotate: "45deg" }],
          marginLeft: armSize * 0.35,
        }}
      />
    </View>
  );
}

/**
 * Top right bookmark ribbon icon with orange top accent and notched tail.
 */
export function BookmarkRibbonBadge({ size = 26 }: { size?: number }) {
  const width = size * 0.82;
  const height = size;

  return (
    <View
      style={{
        width,
        height,
        position: "relative",
      }}
    >
      {/* Top orange crown */}
      <View
        style={{
          width: "100%",
          height: height * 0.32,
          backgroundColor: "#FF8A00",
          borderTopLeftRadius: 4,
          borderTopRightRadius: 4,
          borderWidth: 1.6,
          borderColor: "#0D132B",
          borderBottomWidth: 0,
        }}
      />
      {/* Main ribbon body */}
      <View
        style={{
          width: "100%",
          height: height * 0.68,
          backgroundColor: "#FFFFFF",
          borderWidth: 1.6,
          borderColor: "#0D132B",
          borderTopWidth: 0,
          borderBottomLeftRadius: 2,
          borderBottomRightRadius: 2,
          position: "relative",
          alignItems: "center",
        }}
      >
        {/* V-notch cutout at bottom */}
        <View
          style={{
            position: "absolute",
            bottom: -1,
            width: 0,
            height: 0,
            borderLeftWidth: width * 0.4,
            borderRightWidth: width * 0.4,
            borderBottomWidth: height * 0.24,
            borderLeftColor: "transparent",
            borderRightColor: "transparent",
            borderBottomColor: "#FFFFFF",
            transform: [{ rotate: "180deg" }],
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
});
