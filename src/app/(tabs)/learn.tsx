import React, { useMemo, useState } from "react";
import {
  Image,
  ImageSourcePropType,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { images, lessonTopicPlaceholders } from "@/constants/images";
import { useLanguageStore } from "@/store/language-store";
import { useLearningStore } from "@/store/learning-store";
import { getUnitsByLanguage } from "@/data/units";
import { getLessonsByUnit } from "@/data/lessons";
import { Lesson, Unit } from "@/types/learning";
import { LessonCard, LessonVisualStatus } from "@/components/lesson-card";
import { LessonDetailModal } from "@/components/lesson-detail-modal";
import {
  BookmarkRibbonBadge,
  ChevronLeftIcon,
} from "@/components/lesson-icons";

type ActiveTab = "lessons" | "practice";

export default function LearnScreen() {
  const router = useRouter();
  const { selectedLanguage } = useLanguageStore();
  const {
    completedLessonIds,
    selectedLessonId,
    setSelectedLessonId,
    completeLesson,
    currentUnitNumber,
  } = useLearningStore();

  const [activeTab, setActiveTab] = useState<ActiveTab>("lessons");
  const [modalLesson, setModalLesson] = useState<Lesson | null>(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);

  // 1. Get units for the selected language
  const languageId = selectedLanguage?.id || "es";
  const units = useMemo(() => getUnitsByLanguage(languageId), [languageId]);

  // 2. Select current unit (defaulting to Unit 3 as in design, or matching currentUnitNumber)
  const currentUnit: Unit | undefined = useMemo(() => {
    if (!units || units.length === 0) return undefined;
    return (
      units.find((u) => u.unitNumber === currentUnitNumber) ||
      units.find((u) => u.unitNumber === 3) ||
      units[0]
    );
  }, [units, currentUnitNumber]);

  // 3. Get lessons for this unit
  const lessons: Lesson[] = useMemo(() => {
    if (!currentUnit) return [];
    return getLessonsByUnit(currentUnit.id);
  }, [currentUnit]);

  // 4. Determine currently active/in-progress lesson
  const activeLessonId = useMemo(() => {
    if (selectedLessonId && lessons.some((l) => l.id === selectedLessonId)) {
      return selectedLessonId;
    }
    // Default to the 3rd lesson or first incomplete lesson
    if (lessons.length >= 3) return lessons[2].id;
    return lessons[0]?.id || null;
  }, [selectedLessonId, lessons]);

  // 5. Calculate completed count for subtitle display
  const completedCount = useMemo(() => {
    return lessons.filter((l) => completedLessonIds.includes(l.id)).length;
  }, [lessons, completedLessonIds]);

  // Dynamic lesson image resolver using rich assets from assets/
  const getLessonImageSource = (lesson: Lesson, index: number): ImageSourcePropType => {
    const titleLower = lesson.title.toLowerCase();
    if (titleLower.includes("café") || titleLower.includes("cafe") || index === 2) {
      return images.lessonIconCafe;
    }
    if (titleLower.includes("greet") || titleLower.includes("intro") || index === 0) {
      return images.earth;
    }
    if (titleLower.includes("daily") || index === 1) {
      return images.streakFire;
    }
    if (titleLower.includes("travel") || titleLower.includes("direction") || index === 3) {
      return images.palace;
    }
    if (titleLower.includes("shop") || index === 4) {
      return images.treasure;
    }
    if (titleLower.includes("family") || titleLower.includes("friend") || index === 5) {
      return lessonTopicPlaceholders.family;
    }
    return lessonTopicPlaceholders.default;
  };

  const handleBackPress = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.push("/(tabs)");
    }
  };

  const handleLessonPress = (lesson: Lesson) => {
    setSelectedLessonId(lesson.id);
    setModalLesson(lesson);
    setModalVisible(true);
  };

  const handleToggleComplete = (lessonId: string) => {
    completeLesson(lessonId);
    setModalVisible(false);
  };

  const handleToggleBookmark = () => {
    setIsBookmarked((prev) => !prev);
  };

  // Header display texts matching design
  const unitTitle = currentUnit?.title || "At the Café";
  const unitNumber = currentUnit?.unitNumber || 3;
  const totalLessons = lessons.length || 6;
  // If user completed some, show completedCount + in_progress count or 3 as per screenshot
  const displayProgressCount = Math.max(
    3,
    Math.min(totalLessons, completedCount + 1)
  );
  const unitSubtitle = `Unit ${unitNumber} • ${displayProgressCount} / ${totalLessons} lessons`;

  return (
    <SafeAreaView edges={["top"]} style={styles.safeArea}>
      {/* =================================================================== */}
      {/* 1. TOP BAR / HEADER                                                 */}
      {/* =================================================================== */}
      <View style={styles.headerBar}>
        {/* Left: Back button `<` */}
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={handleBackPress}
          style={styles.backButton}
          accessibilityRole="button"
          accessibilityLabel="Go back"
        >
          <ChevronLeftIcon size={22} color="#0D132B" />
        </TouchableOpacity>

        {/* Center: Unit Title & Progress Subtitle */}
        <View style={styles.headerTitleContainer}>
          <Text
            numberOfLines={1}
            style={styles.headerTitle}
          >
            {unitTitle}
          </Text>
          <Text style={styles.headerSubtitle}>{unitSubtitle}</Text>
        </View>

        {/* Right: Bookmark Ribbon Button */}
        <TouchableOpacity
          activeOpacity={0.75}
          onPress={handleToggleBookmark}
          style={styles.bookmarkButton}
          accessibilityRole="button"
          accessibilityLabel={isBookmarked ? "Remove bookmark" : "Bookmark this unit"}
        >
          <BookmarkRibbonBadge size={26} active={isBookmarked} />
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* =================================================================== */}
        {/* 2. HERO BANNER ILLUSTRATION (Fox drinking coffee at Café)           */}
        {/* =================================================================== */}
        <View style={styles.heroContainer}>
          <Image
            source={images.lessonHeroCafe}
            style={styles.heroImage}
            resizeMode="contain"
          />
        </View>

        {/* =================================================================== */}
        {/* 3. SEGMENTED CONTROL: Lessons | Practice                            */}
        {/* =================================================================== */}
        <View style={styles.segmentedContainer}>
          {/* Lessons Tab */}
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => setActiveTab("lessons")}
            style={[
              styles.tabButton,
              activeTab === "lessons" && styles.tabButtonActive,
            ]}
            accessibilityRole="tab"
            accessibilityState={{ selected: activeTab === "lessons" }}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === "lessons" ? styles.tabTextActive : styles.tabTextInactive,
              ]}
            >
              Lessons
            </Text>
            {/* Active Purple Bottom Underline Bar */}
            {activeTab === "lessons" && <View style={styles.tabIndicatorBar} />}
          </TouchableOpacity>

          {/* Practice Tab */}
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => setActiveTab("practice")}
            style={[
              styles.tabButton,
              activeTab === "practice" && styles.tabButtonActive,
            ]}
            accessibilityRole="tab"
            accessibilityState={{ selected: activeTab === "practice" }}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === "practice" ? styles.tabTextActive : styles.tabTextInactive,
              ]}
            >
              Practice
            </Text>
            {/* Active Purple Bottom Underline Bar */}
            {activeTab === "practice" && <View style={styles.tabIndicatorBar} />}
          </TouchableOpacity>
        </View>

        {/* =================================================================== */}
        {/* 4. LESSONS LIST                                                     */}
        {/* =================================================================== */}
        {activeTab === "lessons" && (
          <View style={styles.lessonsList}>
            {lessons.map((lesson, index) => {
              const orderNumber = index + 1;
              const hasUserCompletedAny = completedLessonIds.some((id) =>
                lessons.some((l) => l.id === id)
              );
              const isCompleted = hasUserCompletedAny
                ? completedLessonIds.includes(lesson.id)
                : orderNumber <= 2;

              const isInProgress =
                lesson.id === activeLessonId ||
                (!isCompleted && orderNumber === 3 && !selectedLessonId);

              let status: LessonVisualStatus = "locked";
              if (isCompleted) {
                status = "completed";
              } else if (isInProgress) {
                status = "in_progress";
              }

              const lessonImage = getLessonImageSource(lesson, index);

              return (
                <LessonCard
                  key={lesson.id}
                  lesson={lesson}
                  orderNumber={orderNumber}
                  status={status}
                  lessonImage={lessonImage}
                  subLabelOverride={`0 / ${totalLessons} lessons`}
                  onPress={() => handleLessonPress(lesson)}
                />
              );
            })}
          </View>
        )}

        {/* =================================================================== */}
        {/* 5. PRACTICE TAB CONTENT (When Practice is active)                   */}
        {/* =================================================================== */}
        {activeTab === "practice" && (
          <View style={styles.practiceContainer}>
            <View style={styles.practiceCard}>
              <Text style={styles.practiceCardTitle}>Daily Flashcards</Text>
              <Text style={styles.practiceCardSubtitle}>
                Master 10 key words from {unitTitle} with spaced repetition.
              </Text>
              <TouchableOpacity
                activeOpacity={0.88}
                onPress={() => router.push("/ai-teacher")}
                style={styles.practiceActionButton}
              >
                <Text style={styles.practiceActionText}>Start Flashcards</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.practiceCard}>
              <Text style={styles.practiceCardTitle}>Speaking Warmup</Text>
              <Text style={styles.practiceCardSubtitle}>
                Practice native café pronunciation with your live AI Teacher.
              </Text>
              <TouchableOpacity
                activeOpacity={0.88}
                onPress={() =>
                  router.push({
                    pathname: "/(tabs)/ai-teacher",
                    params: activeLessonId ? { lessonId: activeLessonId } : undefined,
                  })
                }
                style={styles.practiceActionButton}
              >
                <Text style={styles.practiceActionText}>Launch AI Teacher</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </ScrollView>

      {/* =================================================================== */}
      {/* 6. LESSON DETAIL MODAL                                              */}
      {/* =================================================================== */}
      <LessonDetailModal
        visible={modalVisible}
        lesson={modalLesson}
        lessonImage={
          modalLesson
            ? getLessonImageSource(
                modalLesson,
                lessons.findIndex((l) => l.id === modalLesson.id)
              )
            : undefined
        }
        isCompleted={modalLesson ? completedLessonIds.includes(modalLesson.id) : false}
        onClose={() => setModalVisible(false)}
        onToggleComplete={handleToggleComplete}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  headerBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 10,
    backgroundColor: "#FFFFFF",
    zIndex: 10,
  },
  backButton: {
    width: 40,
    height: 40,
    alignItems: "flex-start",
    justifyContent: "center",
  },
  headerTitleContainer: {
    flex: 1,
    paddingHorizontal: 8,
  },
  headerTitle: {
    fontFamily: "Poppins-Bold",
    fontSize: 20,
    color: "#0D132B",
  },
  headerSubtitle: {
    fontFamily: "Poppins-Regular",
    fontSize: 13,
    color: "#6B7280",
    marginTop: 1,
  },
  bookmarkButton: {
    width: 40,
    height: 40,
    alignItems: "flex-end",
    justifyContent: "center",
  },
  scrollContent: {
    paddingBottom: 36,
  },
  heroContainer: {
    width: "100%",
    aspectRatio: 546 / 375,
    maxHeight: 340,
    overflow: "hidden",
    position: "relative",
    backgroundColor: "#FFFFFF",
    alignSelf: "center",
  },
  heroImage: {
    width: "100%",
    height: "100%",
  },
  segmentedContainer: {
    flexDirection: "row",
    backgroundColor: "#EEF0F7",
    borderRadius: 20,
    marginHorizontal: 20,
    marginTop: 12,
    marginBottom: 20,
    padding: 4,
    height: 52,
  },
  tabButton: {
    flex: 1,
    height: "100%",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 16,
    position: "relative",
  },
  tabButtonActive: {
    backgroundColor: "#FFFFFF",
    shadowColor: "#0D132B",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  tabText: {
    fontFamily: "Poppins-SemiBold",
    fontSize: 15,
  },
  tabTextActive: {
    color: "#5856D6",
  },
  tabTextInactive: {
    color: "#6B7280",
  },
  tabIndicatorBar: {
    position: "absolute",
    bottom: 2,
    width: 36,
    height: 3,
    borderRadius: 2,
    backgroundColor: "#5856D6",
  },
  lessonsList: {
    paddingHorizontal: 20,
    maxWidth: 540,
    width: "100%",
    alignSelf: "center",
  },
  practiceContainer: {
    paddingHorizontal: 20,
    maxWidth: 540,
    width: "100%",
    alignSelf: "center",
    gap: 16,
  },
  practiceCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    borderWidth: 1.2,
    borderColor: "#EEF0F7",
    padding: 20,
    shadowColor: "#0D132B",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },
  practiceCardTitle: {
    fontFamily: "Poppins-Bold",
    fontSize: 17,
    color: "#0D132B",
  },
  practiceCardSubtitle: {
    fontFamily: "Poppins-Regular",
    fontSize: 14,
    color: "#6B7280",
    marginTop: 4,
    marginBottom: 16,
    lineHeight: 20,
  },
  practiceActionButton: {
    backgroundColor: "#6366F1",
    height: 44,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  practiceActionText: {
    fontFamily: "Poppins-Bold",
    fontSize: 14,
    color: "#FFFFFF",
  },
});
