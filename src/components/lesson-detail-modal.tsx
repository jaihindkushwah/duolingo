import React from "react";
import {
  Image,
  ImageSourcePropType,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useRouter } from "expo-router";
import { Lesson } from "@/types/learning";
import { CompletedCheckCircle } from "@/components/lesson-icons";

interface LessonDetailModalProps {
  visible: boolean;
  lesson: Lesson | null;
  lessonImage?: ImageSourcePropType;
  isCompleted: boolean;
  onClose: () => void;
  onToggleComplete: (lessonId: string) => void;
}

export function LessonDetailModal({
  visible,
  lesson,
  lessonImage,
  isCompleted,
  onClose,
  onToggleComplete,
}: LessonDetailModalProps) {
  const router = useRouter();

  if (!lesson) return null;

  const handleStartLesson = () => {
    onClose();
    router.push({
      pathname: "/(tabs)/ai-teacher",
      params: { lessonId: lesson.id },
    });
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.backdrop}>
        <View style={styles.modalContent}>
          {/* Header */}
          <View className="flex-row items-center justify-between pb-3 border-b border-gray-100">
            {lessonImage && (
              <View style={styles.headerImageContainer}>
                <Image
                  source={lessonImage}
                  style={styles.headerThumbnail}
                  resizeMode="contain"
                />
              </View>
            )}
            <View className="flex-1 pr-2">
              <Text className="font-poppins-bold text-[18px] text-text-primary">
                {lesson.title}
              </Text>
              <Text className="font-poppins-regular text-[13px] text-text-secondary mt-0.5">
                {lesson.estimatedMinutes} mins • +{lesson.xpReward} XP
              </Text>
            </View>

            <TouchableOpacity
              activeOpacity={0.7}
              onPress={onClose}
              style={styles.closeButton}
            >
              <Text className="font-poppins-bold text-[16px] text-[#6B7280]">
                ✕
              </Text>
            </TouchableOpacity>
          </View>

          {/* Body */}
          <ScrollView
            style={styles.scrollArea}
            showsVerticalScrollIndicator={false}
          >
            {/* Description */}
            <Text className="font-poppins-regular text-[14px] text-[#4B5563] my-3 leading-5">
              {lesson.description}
            </Text>

            {/* Goals */}
            {lesson.goals && lesson.goals.length > 0 && (
              <View className="mb-4 bg-[#F8F9FE] p-3.5 rounded-2xl">
                <Text className="font-poppins-semibold text-[13px] text-[#1E293B] mb-2">
                  Lesson Goals:
                </Text>
                {lesson.goals.map((goal, idx) => (
                  <View key={idx} className="flex-row items-start mb-1.5">
                    <Text className="text-[#6366F1] font-poppins-bold mr-2 text-[14px]">
                      •
                    </Text>
                    <Text className="flex-1 font-poppins-regular text-[13px] text-[#475569]">
                      {goal}
                    </Text>
                  </View>
                ))}
              </View>
            )}

            {/* Vocabulary Chips */}
            {lesson.vocabulary && lesson.vocabulary.length > 0 && (
              <View className="mb-4">
                <Text className="font-poppins-semibold text-[13px] text-[#1E293B] mb-2">
                  Vocabulary Highlights:
                </Text>
                <View className="flex-row flex-wrap gap-2">
                  {lesson.vocabulary.slice(0, 4).map((vocab) => (
                    <View
                      key={vocab.id}
                      className="bg-white border border-[#E2E8F0] px-3 py-1.5 rounded-full"
                    >
                      <Text className="font-poppins-medium text-[12px] text-[#334155]">
                        {vocab.word} -{" "}
                        <Text className="text-[#64748B]">
                          {vocab.translation}
                        </Text>
                      </Text>
                    </View>
                  ))}
                </View>
              </View>
            )}
          </ScrollView>

          {/* Action Buttons */}
          <View className="pt-3 gap-2 border-t border-gray-100">
            <TouchableOpacity
              activeOpacity={0.88}
              onPress={handleStartLesson}
              style={styles.primaryButton}
            >
              <Text className="font-poppins-bold text-[15px] text-white">
                Start Lesson
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => onToggleComplete(lesson.id)}
              style={styles.secondaryButton}
            >
              <View className="flex-row items-center justify-center">
                {isCompleted && (
                  <View className="mr-2">
                    <CompletedCheckCircle size={18} />
                  </View>
                )}
                <Text className="font-poppins-medium text-[14px] text-[#4F46E5]">
                  {isCompleted
                    ? "Completed (Tap to Reset)"
                    : "Mark as Completed"}
                </Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(13, 19, 43, 0.45)",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  modalContent: {
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    padding: 22,
    width: "100%",
    maxWidth: 420,
    maxHeight: "80%",
    shadowColor: "#0D132B",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 8,
  },
  headerImageContainer: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: "#FAF9FF",
    borderWidth: 1,
    borderColor: "#EEF0F8",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  headerThumbnail: {
    width: 38,
    height: 38,
  },
  closeButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#F3F4F6",
    alignItems: "center",
    justifyContent: "center",
  },
  scrollArea: {
    maxHeight: 280,
  },
  primaryButton: {
    backgroundColor: "#6366F1",
    height: 48,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#6366F1",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  secondaryButton: {
    backgroundColor: "#EEF0F7",
    height: 44,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
});
