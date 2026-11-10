import React from "react";
import {
  Image,
  ImageSourcePropType,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Lesson } from "@/types/learning";
import {
  CompletedCheckCircle,
  LessonLockIcon,
} from "@/components/lesson-icons";

export type LessonVisualStatus = "completed" | "in_progress" | "locked";

interface LessonCardProps {
  lesson: Lesson;
  orderNumber: number;
  status: LessonVisualStatus;
  lessonImage?: ImageSourcePropType;
  subLabelOverride?: string;
  onPress: () => void;
}

export function LessonCard({
  lesson,
  orderNumber,
  status,
  lessonImage,
  subLabelOverride,
  onPress,
}: LessonCardProps) {
  const isInProgress = status === "in_progress";
  const isCompleted = status === "completed";

  return (
    <TouchableOpacity
      activeOpacity={0.88}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`Lesson ${orderNumber}: ${lesson.title}, status: ${status}`}
      style={[
        styles.cardContainer,
        isInProgress && styles.cardActive,
      ]}
    >
      {/* Left Info Column */}
      <View className="flex-1 pr-3 justify-center">
        {/* Lesson Number Header */}
        <Text
          className={`font-poppins-medium text-[13px] ${
            isInProgress ? "text-[#5856D6]" : "text-[#8B95A5]"
          }`}
        >
          Lesson {orderNumber}
        </Text>

        {/* Lesson Title */}
        <Text
          numberOfLines={1}
          className="font-poppins-bold text-[16px] text-text-primary mt-1"
        >
          {lesson.title}
        </Text>

        {/* Subtitle / Status */}
        {isInProgress && (
          <Text className="font-poppins-medium text-[13px] text-[#5856D6] mt-1">
            In progress
          </Text>
        )}

        {!isInProgress && !isCompleted && (
          <Text className="font-poppins-regular text-[13px] text-[#8B95A5] mt-1">
            {subLabelOverride || "0 / 6 lessons"}
          </Text>
        )}
      </View>

      {/* Right Accessory Column */}
      <View className="items-center justify-center">
        {isCompleted && <CompletedCheckCircle size={26} />}

        {isInProgress && lessonImage && (
          <View style={styles.lessonImageContainer}>
            <Image
              source={lessonImage}
              style={styles.lessonThumbnail}
              resizeMode="contain"
            />
          </View>
        )}

        {!isInProgress && !isCompleted && (
          <View style={styles.lockContainer}>
            <LessonLockIcon size={22} color="#64748B" />
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  cardContainer: {
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    borderWidth: 1.2,
    borderColor: "#EEF0F7",
    paddingHorizontal: 20,
    paddingVertical: 18,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 14,
    shadowColor: "#0D132B",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },
  cardActive: {
    borderColor: "#6366F1",
    borderWidth: 1.8,
    backgroundColor: "#FAF9FF",
    shadowColor: "#6366F1",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 3,
  },
  lessonImageContainer: {
    width: 52,
    height: 52,
    alignItems: "center",
    justifyContent: "center",
  },
  lessonThumbnail: {
    width: 48,
    height: 48,
  },
  lockContainer: {
    width: 32,
    height: 32,
    alignItems: "center",
    justifyContent: "center",
  },
});
