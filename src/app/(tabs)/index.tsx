import React from "react";
import {
  Image,
  ImageStyle,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { useUser } from "@clerk/expo";
import { images } from "@/constants/images";
import { useLanguageStore } from "@/store/language-store";
import { useLearningStore, TodayPlanItem } from "@/store/learning-store";
import { FlagIcon } from "@/components/flag-icon";
import { posthog } from "@/lib/posthog";
import { posthogLog } from "@/lib/posthog-logger";
import {
  NotificationBellIcon,
  PlanBookIcon,
  PlanCheckmarkIcon,
  PlanHeadphonesIcon,
  PlanPendingCircle,
  PlanVocabIcon,
  VideoCallIcon,
} from "@/components/home-icons";

// Map language codes to native greetings
const GREETINGS_BY_LANGUAGE: Record<string, string> = {
  es: "Hola",
  fr: "Bonjour",
  de: "Hallo",
  ja: "Konnichiwa",
  ko: "Annyeong",
  zh: "Ni hao",
  it: "Ciao",
};

export default function HomeScreen() {
  const router = useRouter();
  const { user } = useUser();
  const { selectedLanguage } = useLanguageStore();
  const {
    dailyXp,
    dailyGoalXp,
    streakDays,
    currentUnitNumber,
    currentLevel,
    todayPlan,
    togglePlanItem,
  } = useLearningStore();

  const langCode = selectedLanguage?.code || "es";
  const greeting = GREETINGS_BY_LANGUAGE[langCode] || "Hola";
  const displayName =
    user?.firstName ||
    user?.username ||
    user?.primaryEmailAddress?.emailAddress?.split("@")[0] ||
    "Alex";

  const languageName = selectedLanguage?.name || "Spanish";

  // Daily goal XP percentage (clamped between 0 and 100)
  const xpPercent = Math.min(
    100,
    Math.max(0, Math.round((dailyXp / dailyGoalXp) * 100))
  );

  const handleContinueLearning = () => {
    const learningContext = {
      entry_point: "continue_learning",
      language_id: selectedLanguage?.id ?? "es",
      unit_number: currentUnitNumber,
      level: currentLevel,
    };
    posthog?.capture("learning_started", learningContext);
    posthogLog.learningStarted({
      entryPoint: learningContext.entry_point,
      languageId: learningContext.language_id,
      unitNumber: learningContext.unit_number,
      level: learningContext.level,
    });
    router.push("/learn");
  };

  const handleOpenVideoCall = () => {
    posthog?.capture("ai_teacher_started", {
      entry_point: "home_video_call",
    });
    router.push("/ai-teacher");
  };

  const handlePlanItemPress = (item: TodayPlanItem) => {
    if (item.route) {
      posthog?.capture("daily_plan_item_opened", {
        plan_item_id: item.id,
        plan_item_type: item.type,
      });
      router.push(item.route as any);
    }
  };

  const handlePlanItemToggle = (item: TodayPlanItem) => {
    const completed = !item.completed;
    togglePlanItem(item.id);
    posthog?.capture("daily_plan_item_toggled", {
      plan_item_id: item.id,
      plan_item_type: item.type,
      completed,
    });
    posthogLog.dailyPlanItemToggled({
      planItemId: item.id,
      planItemType: item.type,
      completed,
    });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* ================================================================= */}
        {/* 1. TOP HEADER: Flag + Greeting & Streak + Bell                    */}
        {/* ================================================================= */}
        <View className="flex-row items-center justify-between pt-1 pb-4">
          {/* Left: Flag Pill & Greeting */}
          <View className="flex-row items-center">
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => router.push("/language-select")}
              accessibilityRole="button"
              accessibilityLabel={`Current language: ${languageName}. Tap to change.`}
            >
              <FlagIcon
                code={langCode}
                size={38}
                flagEmoji={selectedLanguage?.flagEmoji || "🇪🇸"}
              />
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => router.push("/language-select")}
              className="ml-3"
            >
              <Text className="font-poppins-bold text-[20px] text-text-primary">
                {greeting}, {displayName}! 👋
              </Text>
            </TouchableOpacity>
          </View>

          {/* Right: Streak & Notifications */}
          <View className="flex-row items-center">
            {/* Streak flame badge */}
            <View className="flex-row items-center mr-4">
              <Image
                source={images.streakFire}
                style={styles.streakFireImage as ImageStyle}
                resizeMode="contain"
              />
              <Text className="ml-1.5 font-poppins-bold text-[16px] text-[#4B5563]">
                {streakDays}
              </Text>
            </View>

            {/* Notification Bell */}
            <TouchableOpacity
              activeOpacity={0.7}
              className="h-10 w-10 items-center justify-center rounded-full"
              accessibilityRole="button"
              accessibilityLabel="Notifications"
            >
              <NotificationBellIcon size={24} color="#0D132B" />
            </TouchableOpacity>
          </View>
        </View>

        {/* ================================================================= */}
        {/* 2. DAILY GOAL CARD: 15 / 20 XP + 3D Treasure Chest                */}
        {/* ================================================================= */}
        <View
          className="rounded-3xl p-5 mb-5 flex-row items-center justify-between"
          style={styles.dailyGoalCard}
        >
          {/* Left: Text & Progress Bar */}
          <View className="flex-1 pr-3">
            <Text className="font-poppins-medium text-[14px] text-text-secondary">
              Daily goal
            </Text>

            <View className="flex-row items-baseline mt-1 mb-3">
              <Text className="font-poppins-bold text-[26px] text-text-primary">
                {dailyXp}
              </Text>
              <Text className="font-poppins-medium text-[16px] text-[#9CA3AF] ml-1">
                / {dailyGoalXp} XP
              </Text>
            </View>

            {/* Progress bar track */}
            <View style={styles.progressTrack}>
              <View
                style={[styles.progressFill, { width: `${xpPercent}%` }]}
              />
            </View>
          </View>

          {/* Right: 3D Chest Asset */}
          <View style={styles.treasureContainer}>
            <Image
              source={images.treasure}
              style={styles.treasureImage as ImageStyle}
              resizeMode="contain"
            />
          </View>
        </View>

        {/* ================================================================= */}
        {/* 3. CONTINUE LEARNING CARD: Spanish A1 • Unit 3 + Palace           */}
        {/* ================================================================= */}
        <View
          className="rounded-3xl mb-6 relative overflow-hidden"
          style={styles.continueCard}
        >
          {/* Palace Illustration anchored to right side */}
          <Image
            source={images.palace}
            style={styles.palaceImage as ImageStyle}
            resizeMode="contain"
            pointerEvents="none"
          />

          {/* Card Content (left side) */}
          <View style={styles.continueCardContent}>
            <Text className="font-poppins-medium text-[14px] text-white/85">
              Continue learning
            </Text>

            <Text className="font-poppins-bold text-[26px] text-white mt-0.5">
              {languageName}
            </Text>

            <Text className="font-poppins-medium text-[14px] text-white/90 mt-0.5 mb-4">
              {currentLevel} • Unit {currentUnitNumber}
            </Text>

            <TouchableOpacity
              activeOpacity={0.88}
              onPress={handleContinueLearning}
              style={styles.continueButton}
              accessibilityRole="button"
              accessibilityLabel={`Continue learning ${languageName}`}
            >
              <Text className="font-poppins-semibold text-[14px] text-[#5636E8]">
                Continue
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* ================================================================= */}
        {/* 4. TODAY'S PLAN: Lesson, AI Conversation, New words               */}
        {/* ================================================================= */}
        <View className="mb-5">
          {/* Section Header */}
          <View className="flex-row items-center justify-between mb-3.5">
            <Text className="font-poppins-bold text-[19px] text-text-primary">
              Today&apos;s plan
            </Text>
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => router.push("/learn")}
              accessibilityRole="button"
              accessibilityLabel="View all plan items"
            >
              <Text className="font-poppins-semibold text-[14px] text-lingua-purple">
                View all
              </Text>
            </TouchableOpacity>
          </View>

          {/* Plan Items List */}
          <View className="gap-3.5">
            {todayPlan.map((item) => {
              const isCompleted = item.completed;

              return (
                <View
                  key={item.id}
                  className="flex-row items-center justify-between py-1"
                >
                  {/* Left: Pressable to navigate to task */}
                  <TouchableOpacity
                    activeOpacity={0.75}
                    onPress={() => handlePlanItemPress(item)}
                    className="flex-1 flex-row items-center pr-3"
                  >
                    {/* Icon container */}
                    <View
                      style={[
                        styles.planIconBox,
                        item.type === "lesson" && styles.lessonIconBg,
                        item.type === "conversation" && styles.conversationIconBg,
                        item.type === "vocabulary" && styles.vocabIconBg,
                      ]}
                    >
                      {item.type === "lesson" && <PlanBookIcon size={22} />}
                      {item.type === "conversation" && (
                        <PlanHeadphonesIcon size={24} />
                      )}
                      {item.type === "vocabulary" && (
                        <PlanVocabIcon size={22} cutoutColor="#F87171" />
                      )}
                    </View>

                    {/* Title & Subtitle */}
                    <View className="ml-3.5 flex-1">
                      <Text className="font-poppins-bold text-[15px] text-text-primary">
                        {item.title}
                      </Text>
                      <Text className="font-poppins text-[13px] text-text-secondary mt-0.5">
                        {item.subtitle}
                      </Text>
                    </View>
                  </TouchableOpacity>

                  {/* Right: Checkmark / Status Toggle */}
                  <TouchableOpacity
                    activeOpacity={0.75}
                    onPress={() => handlePlanItemToggle(item)}
                    hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                    accessibilityRole="checkbox"
                    accessibilityState={{ checked: isCompleted }}
                    accessibilityLabel={`Mark ${item.title} as ${
                      isCompleted ? "incomplete" : "completed"
                    }`}
                  >
                    {isCompleted ? (
                      <PlanCheckmarkIcon bgColor="#5B44E6" size={24} />
                    ) : (
                      <PlanPendingCircle size={24} borderColor="#9CA3AF" />
                    )}
                  </TouchableOpacity>
                </View>
              );
            })}
          </View>
        </View>

        {/* ================================================================= */}
        {/* 5. NEXT UP CARD: AI Video Call + Sofia Avatar & Green Button      */}
        {/* ================================================================= */}
        <TouchableOpacity
          activeOpacity={0.9}
          onPress={handleOpenVideoCall}
          className="rounded-3xl p-5 mb-4 flex-row items-center justify-between"
          style={styles.nextUpCard}
          accessibilityRole="button"
          accessibilityLabel="Next up: AI Video Call, Practice speaking"
        >
          {/* Left: Text */}
          <View className="flex-1 pr-2">
            <Text className="font-poppins-medium text-[12px] text-text-secondary">
              Next up
            </Text>
            <Text className="font-poppins-bold text-[18px] text-text-primary mt-0.5">
              AI Video Call
            </Text>
            <Text className="font-poppins text-[13px] text-text-secondary mt-0.5">
              Practice speaking
            </Text>
          </View>

          {/* Right: Teacher Avatar & Green Call Button */}
          <View className="flex-row items-center">
            {/* Teacher avatar with circular white border */}
            <View style={styles.teacherAvatarContainer}>
              <Image
                source={images.aiTeacherAvatar}
                style={styles.teacherAvatarImage as ImageStyle}
                resizeMode="cover"
              />
            </View>

            {/* Vibrant green circular video call button */}
            <View style={styles.videoCallButton}>
              <VideoCallIcon size={22} color="#FFFFFF" />
            </View>
          </View>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 28,
    maxWidth: 520,
    width: "100%",
    alignSelf: "center",
  },
  streakFireImage: {
    width: 22,
    height: 26,
  },
  dailyGoalCard: {
    backgroundColor: "#FFF9F0",
  },
  progressTrack: {
    width: 160,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#FFE2C2",
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    borderRadius: 4,
    backgroundColor: "#FF8A00",
  },
  treasureContainer: {
    width: 96,
    height: 88,
    alignItems: "center",
    justifyContent: "center",
  },
  treasureImage: {
    width: 96,
    height: 88,
  },
  continueCard: {
    backgroundColor: "#5636E8",
    height: 195,
  },
  palaceImage: {
    position: "absolute",
    right: -8,
    bottom: -6,
    width: 190,
    height: 190,
  },
  continueCardContent: {
    padding: 20,
    width: "60%",
    height: "100%",
    justifyContent: "center",
  },
  continueButton: {
    backgroundColor: "#FFFFFF",
    borderRadius: 9999,
    height: 40,
    width: 114,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#0D132B",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  planIconBox: {
    width: 48,
    height: 48,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  lessonIconBg: {
    backgroundColor: "#5B44E6",
  },
  conversationIconBg: {
    backgroundColor: "#635BFF",
  },
  vocabIconBg: {
    backgroundColor: "#F87171",
  },
  nextUpCard: {
    backgroundColor: "#F1F8ED",
  },
  teacherAvatarContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    overflow: "hidden",
    borderWidth: 2,
    borderColor: "#FFFFFF",
    backgroundColor: "#E5E7EB",
  },
  teacherAvatarImage: {
    width: "100%",
    height: "100%",
  },
  videoCallButton: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: "#6CC534",
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 10,
    shadowColor: "#6CC534",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 3,
  },
});
