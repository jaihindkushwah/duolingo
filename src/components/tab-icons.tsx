import React from "react";
import { StyleSheet, View } from "react-native";

interface TabIconProps {
  color: string;
  size?: number;
  focused?: boolean;
  cutoutColor?: string;
}

/**
 * 1. Home Icon
 * Matches the friendly Duolingo-style house with roof and rounded body
 */
export function HomeTabIcon({
  color,
  size = 24,
  focused = false,
  cutoutColor = "#F3EFFF",
}: TabIconProps) {
  if (focused) {
    return (
      <View style={[styles.center, { width: size, height: size, position: "relative" }]}>
        {/* Roof Peak (solid rotated square) */}
        <View
          style={{
            position: "absolute",
            top: 3,
            width: 14,
            height: 14,
            backgroundColor: color,
            transform: [{ rotate: "45deg" }],
            borderRadius: 2,
          }}
        />
        {/* House Body */}
        <View
          style={{
            position: "absolute",
            bottom: 2,
            width: 17,
            height: 12,
            backgroundColor: color,
            borderBottomLeftRadius: 3,
            borderBottomRightRadius: 3,
            alignItems: "center",
            justifyContent: "flex-end",
          }}
        >
          {/* Doorway cutout */}
          <View
            style={{
              width: 5,
              height: 6,
              backgroundColor: cutoutColor,
              borderTopLeftRadius: 2.5,
              borderTopRightRadius: 2.5,
            }}
          />
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.center, { width: size, height: size, position: "relative" }]}>
      {/* Roof peak outline */}
      <View
        style={{
          position: "absolute",
          top: 3,
          width: 14,
          height: 14,
          borderTopWidth: 2.2,
          borderLeftWidth: 2.2,
          borderColor: color,
          transform: [{ rotate: "45deg" }],
          borderRadius: 2,
        }}
      />
      {/* House body outline */}
      <View
        style={{
          position: "absolute",
          bottom: 2,
          width: 17,
          height: 12,
          borderWidth: 2,
          borderTopWidth: 0,
          borderColor: color,
          borderBottomLeftRadius: 3,
          borderBottomRightRadius: 3,
          alignItems: "center",
          justifyContent: "flex-end",
        }}
      >
        {/* Door cutout */}
        <View
          style={{
            width: 5,
            height: 6,
            borderWidth: 1.6,
            borderBottomWidth: 0,
            borderColor: color,
            borderTopLeftRadius: 2.5,
            borderTopRightRadius: 2.5,
          }}
        />
      </View>
    </View>
  );
}

/**
 * 2. Learn Icon
 * Matches the open book with curved pages and center spine
 */
export function LearnTabIcon({ color, size = 24, focused = false }: TabIconProps) {
  if (focused) {
    return (
      <View style={[styles.center, { width: size, height: size }]}>
        <View style={styles.row}>
          {/* Left Page (solid) */}
          <View
            style={{
              width: 10,
              height: 16,
              backgroundColor: color,
              borderTopLeftRadius: 4,
              borderBottomLeftRadius: 4,
              borderTopRightRadius: 1,
              borderBottomRightRadius: 1,
              marginRight: 1,
            }}
          />
          {/* Right Page (solid) */}
          <View
            style={{
              width: 10,
              height: 16,
              backgroundColor: color,
              borderTopRightRadius: 4,
              borderBottomRightRadius: 4,
              borderTopLeftRadius: 1,
              borderBottomLeftRadius: 1,
              marginLeft: 1,
            }}
          />
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.center, { width: size, height: size }]}>
      <View style={styles.row}>
        {/* Left Page (outline) */}
        <View
          style={{
            width: 10,
            height: 16,
            borderWidth: 2,
            borderRightWidth: 1,
            borderColor: color,
            borderTopLeftRadius: 4,
            borderBottomLeftRadius: 4,
          }}
        />
        {/* Right Page (outline) */}
        <View
          style={{
            width: 10,
            height: 16,
            borderWidth: 2,
            borderLeftWidth: 1,
            borderColor: color,
            borderTopRightRadius: 4,
            borderBottomRightRadius: 4,
          }}
        />
      </View>
    </View>
  );
}

/**
 * 3. AI Teacher Icon
 * Mascot head with cute rounded ears, face outline, and expression
 */
export function AITeacherTabIcon({
  color,
  size = 24,
  focused = false,
  cutoutColor = "#F3EFFF",
}: TabIconProps) {
  const earSize = 6;
  const headSize = 18;

  if (focused) {
    return (
      <View style={[styles.center, { width: size, height: size }]}>
        {/* Ears */}
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            width: headSize + 2,
            marginBottom: -4,
            zIndex: 1,
          }}
        >
          <View
            style={{
              width: earSize,
              height: earSize,
              backgroundColor: color,
              borderTopLeftRadius: 3,
              borderTopRightRadius: 3,
              transform: [{ rotate: "-20deg" }],
            }}
          />
          <View
            style={{
              width: earSize,
              height: earSize,
              backgroundColor: color,
              borderTopLeftRadius: 3,
              borderTopRightRadius: 3,
              transform: [{ rotate: "20deg" }],
            }}
          />
        </View>

        {/* Head */}
        <View
          style={{
            width: headSize,
            height: headSize - 2,
            backgroundColor: color,
            borderRadius: 9,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {/* Eyes & Nose (cutout matching circle background) */}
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
                width: 2.2,
                height: 2.2,
                borderRadius: 1.1,
                backgroundColor: cutoutColor,
              }}
            />
            <View
              style={{
                width: 2.2,
                height: 2.2,
                borderRadius: 1.1,
                backgroundColor: cutoutColor,
              }}
            />
          </View>
          <View
            style={{
              width: 2.2,
              height: 1.5,
              borderRadius: 1,
              backgroundColor: cutoutColor,
              marginTop: 2,
            }}
          />
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.center, { width: size, height: size }]}>
      {/* Ears */}
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          width: headSize + 2,
          marginBottom: -4,
          zIndex: 1,
        }}
      >
        <View
          style={{
            width: earSize,
            height: earSize,
            borderWidth: 1.8,
            borderColor: color,
            borderBottomWidth: 0,
            borderTopLeftRadius: 3,
            borderTopRightRadius: 3,
            transform: [{ rotate: "-20deg" }],
          }}
        />
        <View
          style={{
            width: earSize,
            height: earSize,
            borderWidth: 1.8,
            borderColor: color,
            borderBottomWidth: 0,
            borderTopLeftRadius: 3,
            borderTopRightRadius: 3,
            transform: [{ rotate: "20deg" }],
          }}
        />
      </View>

      {/* Head */}
      <View
        style={{
          width: headSize,
          height: headSize - 2,
          borderWidth: 1.8,
          borderColor: color,
          borderRadius: 9,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {/* Eyes */}
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            width: 9,
            marginTop: 1,
          }}
        >
          <View
            style={{
              width: 2,
              height: 2,
              borderRadius: 1,
              backgroundColor: color,
            }}
          />
          <View
            style={{
              width: 2,
              height: 2,
              borderRadius: 1,
              backgroundColor: color,
            }}
          />
        </View>
        {/* Smile */}
        <View
          style={{
            width: 3.5,
            height: 2,
            borderBottomWidth: 1.4,
            borderColor: color,
            borderBottomLeftRadius: 2,
            borderBottomRightRadius: 2,
            marginTop: 1.5,
          }}
        />
      </View>
    </View>
  );
}

/**
 * 4. Chat Icon
 * Rounded speech bubble with tail
 */
export function ChatTabIcon({
  color,
  size = 24,
  focused = false,
  cutoutColor = "#F3EFFF",
}: TabIconProps) {
  if (focused) {
    return (
      <View style={[styles.center, { width: size, height: size }]}>
        <View
          style={{
            width: 20,
            height: 16,
            backgroundColor: color,
            borderRadius: 8,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {/* Inner dots */}
          <View style={{ flexDirection: "row", gap: 2.5 }}>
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
        {/* Tail */}
        <View
          style={{
            position: "absolute",
            bottom: 2,
            left: 3,
            width: 5,
            height: 5,
            backgroundColor: color,
            transform: [{ rotate: "45deg" }],
          }}
        />
      </View>
    );
  }

  return (
    <View style={[styles.center, { width: size, height: size }]}>
      <View
        style={{
          width: 20,
          height: 16,
          borderWidth: 2,
          borderColor: color,
          borderRadius: 8,
        }}
      />
      {/* Tail */}
      <View
        style={{
          position: "absolute",
          bottom: 3,
          left: 3,
          width: 4,
          height: 4,
          borderLeftWidth: 2,
          borderBottomWidth: 2,
          borderColor: color,
          transform: [{ rotate: "45deg" }],
        }}
      />
    </View>
  );
}

/**
 * 5. Profile Icon
 * User silhouette with head circle and shoulders curve
 */
export function ProfileTabIcon({ color, size = 24, focused = false }: TabIconProps) {
  if (focused) {
    return (
      <View style={[styles.center, { width: size, height: size }]}>
        {/* Head */}
        <View
          style={{
            width: 9,
            height: 9,
            borderRadius: 4.5,
            backgroundColor: color,
            marginBottom: 2,
          }}
        />
        {/* Shoulders */}
        <View
          style={{
            width: 18,
            height: 9,
            borderTopLeftRadius: 9,
            borderTopRightRadius: 9,
            backgroundColor: color,
          }}
        />
      </View>
    );
  }

  return (
    <View style={[styles.center, { width: size, height: size }]}>
      {/* Head */}
      <View
        style={{
          width: 9,
          height: 9,
          borderRadius: 4.5,
          borderWidth: 2,
          borderColor: color,
          marginBottom: 2,
        }}
      />
      {/* Shoulders */}
      <View
        style={{
          width: 18,
          height: 9,
          borderWidth: 2,
          borderBottomWidth: 0,
          borderColor: color,
          borderTopLeftRadius: 9,
          borderTopRightRadius: 9,
        }}
      />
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
