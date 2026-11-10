import React, { useEffect, useState } from "react";
import {
  LayoutChangeEvent,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";
import {
  AITeacherTabIcon,
  ChatTabIcon,
  HomeTabIcon,
  LearnTabIcon,
  ProfileTabIcon,
} from "@/components/tab-icons";

const CIRCLE_SIZE = 48;
const TAB_BAR_HEIGHT = 64;
const ACTIVE_COLOR = "#6C4EF5";
const INACTIVE_COLOR = "#6B7280";
const CIRCLE_BG = "#F3EFFF";

interface TabRoute {
  key: string;
  name: string;
  params?: object;
}

export interface CustomTabBarProps {
  state: {
    index: number;
    routes: TabRoute[];
  };
  descriptors?: Record<string, any>;
  navigation?: any;
  navigateToTab?: (routeKey: string) => void;
  insets: {
    top: number;
    bottom: number;
    left: number;
    right: number;
  };
}

interface TabConfig {
  name: string;
  label: string;
  renderIcon: (props: {
    color: string;
    size?: number;
    focused?: boolean;
    cutoutColor?: string;
  }) => React.ReactNode;
}

const TAB_CONFIGS: Record<string, TabConfig> = {
  index: {
    name: "index",
    label: "Home",
    renderIcon: (props) => <HomeTabIcon {...props} />,
  },
  learn: {
    name: "learn",
    label: "Learn",
    renderIcon: (props) => <LearnTabIcon {...props} />,
  },
  "ai-teacher": {
    name: "ai-teacher",
    label: "AI Teacher",
    renderIcon: (props) => <AITeacherTabIcon {...props} />,
  },
  chat: {
    name: "chat",
    label: "Chat",
    renderIcon: (props) => <ChatTabIcon {...props} />,
  },
  profile: {
    name: "profile",
    label: "Profile",
    renderIcon: (props) => <ProfileTabIcon {...props} />,
  },
};

export function CustomTabBar({
  state,
  navigation,
  navigateToTab,
  insets,
}: CustomTabBarProps) {
  const [containerWidth, setContainerWidth] = useState(0);
  const routeCount = state.routes.length;
  const tabWidth = containerWidth > 0 ? containerWidth / routeCount : 0;

  const translateX = useSharedValue(0);
  const isInitialized = useSharedValue(false);

  const onLayout = (event: LayoutChangeEvent) => {
    const width = event.nativeEvent.layout.width;
    if (width > 0 && width !== containerWidth) {
      setContainerWidth(width);
    }
  };

  useEffect(() => {
    if (tabWidth > 0) {
      const targetX = state.index * tabWidth + (tabWidth - CIRCLE_SIZE) / 2;
      if (!isInitialized.value) {
        translateX.value = targetX;
        isInitialized.value = true;
      } else {
        translateX.value = withTiming(targetX, {
          duration: 220,
          easing: Easing.linear,
        });
      }
    }
  }, [state.index, tabWidth, isInitialized, translateX]);

  const circleAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  const bottomPadding = Math.max(insets?.bottom || 0, Platform.OS === "ios" ? 16 : 8);

  return (
    <View
      onLayout={onLayout}
      style={[
        styles.tabBarContainer,
        {
          paddingBottom: bottomPadding,
          height: TAB_BAR_HEIGHT + bottomPadding,
        },
      ]}
    >
      {/* Sliding Active Colored Circle Indicator */}
      {containerWidth > 0 && (
        <Animated.View
          pointerEvents="none"
          style={[
            styles.activeCircleIndicator,
            circleAnimatedStyle,
          ]}
        />
      )}

      {/* Tabs */}
      <View style={styles.tabsRow}>
        {state.routes.map((route: TabRoute, index: number) => {
          const isFocused = state.index === index;
          const config = TAB_CONFIGS[route.name] || {
            name: route.name,
            label: route.name,
            renderIcon: (props: { color: string; size?: number; focused?: boolean }) => (
              <HomeTabIcon {...props} />
            ),
          };

          const onPress = () => {
            if (navigation?.emit) {
              const event = navigation.emit({
                type: "tabPress",
                target: route.key,
                canPreventDefault: true,
              });

              if (!isFocused && !event.defaultPrevented) {
                if (navigateToTab) {
                  navigateToTab(route.key);
                } else if (navigation?.navigate) {
                  navigation.navigate(route.name);
                }
              }
            } else if (navigateToTab) {
              navigateToTab(route.key);
            } else if (navigation?.navigate) {
              navigation.navigate(route.name);
            }
          };

          const onLongPress = () => {
            if (navigation?.emit) {
              navigation.emit({
                type: "tabLongPress",
                target: route.key,
              });
            }
          };

          return (
            <Pressable
              key={route.key}
              accessibilityRole="button"
              accessibilityState={isFocused ? { selected: true } : {}}
              accessibilityLabel={`${config.label} tab`}
              onPress={onPress}
              onLongPress={onLongPress}
              style={styles.tabButton}
            >
              <TabItem
                isFocused={isFocused}
                label={config.label}
                renderIcon={config.renderIcon}
              />
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

function TabItem({
  isFocused,
  label,
  renderIcon,
}: {
  isFocused: boolean;
  label: string;
  renderIcon: (props: {
    color: string;
    size?: number;
    focused?: boolean;
    cutoutColor?: string;
  }) => React.ReactNode;
}) {
  const iconColor = isFocused ? ACTIVE_COLOR : INACTIVE_COLOR;

  return (
    <View style={styles.tabContent}>
      {/* Icon */}
      <View style={[styles.iconWrapper, isFocused && styles.focusedIconWrapper]}>
        {renderIcon({
          color: iconColor,
          size: 24,
          focused: isFocused,
          cutoutColor: CIRCLE_BG,
        })}
      </View>

      {/* Label: Shown ONLY for inactive tabs, hidden for active tab */}
      {!isFocused && (
        <Text numberOfLines={1} style={styles.tabLabel}>
          {label}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  tabBarContainer: {
    backgroundColor: "#FFFFFF",
    borderTopWidth: 1,
    borderTopColor: "#F0F1F5",
    shadowColor: "#0D132B",
    shadowOffset: { width: 0, height: -3 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 8,
    position: "relative",
    justifyContent: "center",
  },
  tabsRow: {
    flexDirection: "row",
    height: TAB_BAR_HEIGHT,
    alignItems: "center",
    position: "relative",
    zIndex: 10,
  },
  tabButton: {
    flex: 1,
    height: TAB_BAR_HEIGHT,
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
    zIndex: 11,
  },
  activeCircleIndicator: {
    position: "absolute",
    top: (TAB_BAR_HEIGHT - CIRCLE_SIZE) / 2,
    left: 0,
    width: CIRCLE_SIZE,
    height: CIRCLE_SIZE,
    borderRadius: CIRCLE_SIZE / 2,
    backgroundColor: CIRCLE_BG,
    borderWidth: 1.2,
    borderColor: "rgba(108, 78, 245, 0.2)",
    shadowColor: "#6C4EF5",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 2,
    zIndex: 1,
  },
  tabContent: {
    alignItems: "center",
    justifyContent: "center",
    height: TAB_BAR_HEIGHT,
    position: "relative",
    zIndex: 12,
  },
  iconWrapper: {
    width: 28,
    height: 28,
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
    zIndex: 15,
  },
  focusedIconWrapper: {
    width: CIRCLE_SIZE,
    height: CIRCLE_SIZE,
    alignItems: "center",
    justifyContent: "center",
  },
  tabLabel: {
    fontFamily: "Poppins-Medium",
    fontSize: 11,
    lineHeight: 14,
    color: "#6B7280",
    marginTop: 3,
    textAlign: "center",
  },
});
