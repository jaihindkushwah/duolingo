import React from "react";
import { StyleSheet, View } from "react-native";
import Svg, { Path } from "react-native-svg";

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
          borderBottomWidth: 2.6,
          borderRightWidth: 2.6,
          borderColor: "#FFFFFF",
          transform: [{ rotate: "45deg" }],
          marginTop: -2,
        }}
      />
    </View>
  );
}

/**
 * Clean outline lock icon for future/locked lessons.
 * Shackle on top with rounded arched top, rectangular body with keyhole.
 * Matches 06-lesson-screen.png: slate grey outline #64748B.
 */
export function LessonLockIcon({
  color = "#64748B",
  size = 22,
}: IconProps) {
  const bodyWidth = size * 0.78;
  const bodyHeight = size * 0.58;
  const shackleWidth = size * 0.5;
  const shackleHeight = size * 0.42;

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
 * Matches 06-lesson-screen.png pixel-perfect design with crisp SVG rendering.
 */
export function BookmarkRibbonBadge({
  size = 28,
  active = false,
}: {
  size?: number;
  active?: boolean;
}) {
  const width = size * 0.75;
  const height = size * 1.08;
  const strokeColor = "#0D132B";
  const bodyBg = active ? "#FFEDD5" : "#FFFFFF";

  return (
    <View style={[styles.center, { width, height }]}>
      <Svg width={width} height={height} viewBox="0 0 24 32" fill="none">
        {/* Main Ribbon Body with notched tail */}
        <Path
          d="M2 10 V29 L12 21.5 L22 29 V10 Z"
          fill={bodyBg}
          stroke={strokeColor}
          strokeWidth="2.2"
          strokeLinejoin="round"
          strokeLinecap="round"
        />

        {/* Top Orange Header Band */}
        <Path
          d="M2 3 C2 2 3 1 4.5 1 H19.5 C21 1 22 2 22 3 V10 H2 Z"
          fill="#FF8A00"
          stroke={strokeColor}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />

        {/* Decorative inner chevron notch cutout */}
        <Path
          d="M7 10 L12 5.5 L17 10 Z"
          fill={bodyBg}
        />
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  center: {
    alignItems: "center",
    justifyContent: "center",
  },
});
