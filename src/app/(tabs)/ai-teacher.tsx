import React, { useEffect, useMemo, useState } from "react";
import {
  Animated,
  Image,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useLocalSearchParams, useRouter } from "expo-router";
import { images } from "@/constants/images";
import { useLanguageStore } from "@/store/language-store";
import { useLearningStore } from "@/store/learning-store";
import { getLessonById, getLessonsByLanguage } from "@/data/lessons";
import { Lesson, PhraseItem } from "@/types/learning";
import {
  CameraControlIcon,
  ChevronLeftIcon,
  EndCallPhoneIcon,
  HeaderBellIcon,
  HeaderVideoIcon,
  MicControlIcon,
  SpeakerSoundIcon,
  SubtitlesControlIcon,
} from "@/components/audio-lesson-icons";

export default function AITeacherScreen() {
  const router = useRouter();
  const searchParams = useLocalSearchParams<{ lessonId?: string }>();
  const { selectedLanguage } = useLanguageStore();
  const {
    streakDays,
    selectedLessonId,
    setSelectedLessonId,
    completeLesson,
    addXp,
  } = useLearningStore();

  // 1. Resolve active lesson ID from params, store, or default to Unit 3 Café lesson
  const resolvedLessonId = useMemo(() => {
    if (searchParams.lessonId && typeof searchParams.lessonId === "string") {
      return searchParams.lessonId;
    }
    if (selectedLessonId) {
      return selectedLessonId;
    }
    // Fallback: Default to "es-unit-3-lesson-3" (At the Café) or first lesson of selected language
    const langId = selectedLanguage?.id || "es";
    const langLessons = getLessonsByLanguage(langId);
    const cafeLesson = langLessons.find((l) => l.id.includes("unit-3-lesson-3"));
    if (cafeLesson) return cafeLesson.id;
    return langLessons[0]?.id || "es-unit-3-lesson-3";
  }, [searchParams.lessonId, selectedLessonId, selectedLanguage?.id]);

  // 2. Fetch full typed lesson data
  const lesson: Lesson | undefined = useMemo(() => {
    return getLessonById(resolvedLessonId);
  }, [resolvedLessonId]);

  // Keep learning store synced with resolved lesson
  useEffect(() => {
    if (resolvedLessonId && resolvedLessonId !== selectedLessonId) {
      setSelectedLessonId(resolvedLessonId);
    }
  }, [resolvedLessonId, selectedLessonId, setSelectedLessonId]);

  // Interactive UI states
  const [isCameraOn, setIsCameraOn] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [subtitlesVisible, setSubtitlesVisible] = useState(false);
  const [audioPlaying, setAudioPlaying] = useState(false);
  const [activePhraseIndex, setActivePhraseIndex] = useState(0);

  // Lesson speech bubble content
  // Default matching design: "¡Muy bien! That was great! 👏"
  const [speechBubbleText, setSpeechBubbleText] = useState({
    target: "¡Muy bien!",
    translation: "That was great! 👏",
  });

  // Dynamic feedback stats matching design: Speaking: Excellent, Pronunciation: Great, Grammar: Good
  const [feedbackStats, setFeedbackStats] = useState({
    speaking: "Excellent",
    pronunciation: "Great",
    grammar: "Good",
  });

  // Pulse animation for recording state
  const [micPulseAnim] = useState(() => new Animated.Value(1));
  const [speakerScaleAnim] = useState(() => new Animated.Value(1));

  // Sync lesson's first phrase or teacher first message if user toggles phrases
  const currentPhrases: PhraseItem[] = useMemo(() => {
    if (lesson?.phrases && lesson.phrases.length > 0) {
      return lesson.phrases;
    }
    return [
      {
        id: "default-praise",
        phrase: "¡Muy bien!",
        translation: "That was great! 👏",
        phonetic: "MOOY BYEHN",
      },
    ];
  }, [lesson]);

  // Handle back navigation
  const handleBackPress = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.push("/(tabs)/learn");
    }
  };

  // Handle toggling student camera preview
  const handleToggleCamera = () => {
    setIsCameraOn((prev) => !prev);
  };

  // Handle toggling audio sound
  const handleToggleMute = () => {
    setIsMuted((prev) => !prev);
  };

  // Handle speaker audio playback button
  const handlePlayPhraseAudio = () => {
    setAudioPlaying(true);
    Animated.sequence([
      Animated.timing(speakerScaleAnim, {
        toValue: 1.25,
        duration: 150,
        useNativeDriver: true,
      }),
      Animated.timing(speakerScaleAnim, {
        toValue: 1,
        duration: 150,
        useNativeDriver: true,
      }),
    ]).start(() => {
      setTimeout(() => setAudioPlaying(false), 800);
    });
  };

  // Handle microphone toggle & simulated speech interaction
  const handleToggleMic = () => {
    if (isListening) {
      // Stop listening early
      setIsListening(false);
      return;
    }

    setIsListening(true);
    setSpeechBubbleText({
      target: "Escuchando...",
      translation: "Listening... speak now!",
    });

    // Start pulsing animation
    Animated.loop(
      Animated.sequence([
        Animated.timing(micPulseAnim, {
          toValue: 1.15,
          duration: 400,
          useNativeDriver: true,
        }),
        Animated.timing(micPulseAnim, {
          toValue: 1,
          duration: 400,
          useNativeDriver: true,
        }),
      ])
    ).start();

    // Simulate AI response after 2.2 seconds
    setTimeout(() => {
      setIsListening(false);
      micPulseAnim.stopAnimation();
      micPulseAnim.setValue(1);

      // Return praise matching design
      setSpeechBubbleText({
        target: "¡Muy bien!",
        translation: "That was great! 👏",
      });

      // Update feedback stats
      setFeedbackStats({
        speaking: "Excellent",
        pronunciation: "Great",
        grammar: "Good",
      });

      // Add local practice XP
      addXp(5);
    }, 2400);
  };

  // Handle ending call
  const handleEndCall = () => {
    if (lesson) {
      completeLesson(lesson.id, lesson.xpReward || 25);
    }
    handleBackPress();
  };

  // Select phrase from subtitles modal
  const handleSelectPhrase = (p: PhraseItem, idx: number) => {
    setActivePhraseIndex(idx);
    setSpeechBubbleText({
      target: p.phrase,
      translation: p.translation,
    });
    setSubtitlesVisible(false);
    handlePlayPhraseAudio();
  };

  const streakDisplay = streakDays > 0 ? streakDays : 12;
  const lessonTitle = lesson?.title || "At the Café";
  const languageName = selectedLanguage?.name || "Spanish";

  return (
    <SafeAreaView edges={["top"]} style={styles.safeArea}>
      {/* =================================================================== */}
      {/* 1. TOP HEADER BAR                                                   */}
      {/* =================================================================== */}
      <View style={styles.headerBar}>
        {/* Left: Back chevron arrow `<` + AI Teacher title + Online badge */}
        <View style={styles.headerLeftGroup}>
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={handleBackPress}
            style={styles.backButton}
            accessibilityRole="button"
            accessibilityLabel="Go back"
          >
            <ChevronLeftIcon size={22} color="#0D132B" />
          </TouchableOpacity>

          <View style={styles.headerTitleContainer}>
            <Text style={styles.headerTitle}>AI Teacher</Text>
            <View style={styles.onlineBadgeRow}>
              <View style={styles.onlineIndicatorDot} />
              <Text style={styles.onlineStatusText}>Online</Text>
            </View>
          </View>
        </View>

        {/* Right Controls: Video toggle pill, Counter "12" pill, Bell/sound pill */}
        <View style={styles.headerRightGroup}>
          {/* Camera toggle pill */}
          <TouchableOpacity
            activeOpacity={0.75}
            onPress={handleToggleCamera}
            style={[
              styles.headerPillButton,
              !isCameraOn && styles.headerPillInactive,
            ]}
            accessibilityRole="button"
            accessibilityLabel="Toggle camera mode"
          >
            <HeaderVideoIcon
              size={18}
              color={isCameraOn ? "#1E293B" : "#9CA3AF"}
            />
          </TouchableOpacity>

          {/* Counter pill: Displays "12" matching design */}
          <View style={styles.headerCounterBadge}>
            <Text style={styles.headerCounterText}>{streakDisplay}</Text>
          </View>

          {/* Sound toggle pill */}
          <TouchableOpacity
            activeOpacity={0.75}
            onPress={handleToggleMute}
            style={[
              styles.headerPillButton,
              isMuted && styles.headerPillInactive,
            ]}
            accessibilityRole="button"
            accessibilityLabel="Toggle teacher audio sound"
          >
            <HeaderBellIcon size={18} color={!isMuted ? "#1E293B" : "#9CA3AF"} />
          </TouchableOpacity>
        </View>
      </View>

      {/* =================================================================== */}
      {/* 2. MAIN TEACHER CALL CARD CONTAINER                                 */}
      {/* =================================================================== */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.mainCallCard}>
          {/* Background Image: Cozy Living Room & Fox Mascot (Clean, no baked UI) */}
          <Image
            source={images.aiTeacherCleanCard}
            style={styles.cardBackgroundImage}
            resizeMode="cover"
          />

          {/* Top-Right Student Privacy Overlay when Camera is Muted */}
          {!isCameraOn && (
            <View style={styles.studentPipMutedOverlay}>
              <Text style={styles.studentPipMutedEmoji}>👤</Text>
              <Text style={styles.studentPipMutedText}>Camera Off</Text>
            </View>
          )}

          {/* =============================================================== */}
          {/* TEACHER RESPONSE SPEECH BUBBLE                                  */}
          {/* =============================================================== */}
          <View style={styles.speechBubbleWrapper}>
            <View style={styles.speechBubbleCard}>
              <View style={styles.speechBubbleTextGroup}>
                <Text style={styles.speechBubbleTargetText}>
                  {speechBubbleText.target}
                </Text>
                <Text style={styles.speechBubbleTranslationText}>
                  {speechBubbleText.translation}
                </Text>
              </View>

              {/* Purple Speaker Audio Icon */}
              <TouchableOpacity
                activeOpacity={0.75}
                onPress={handlePlayPhraseAudio}
                style={styles.speakerButton}
                accessibilityRole="button"
                accessibilityLabel="Play audio pronunciation"
              >
                <Animated.View
                  style={{
                    transform: [{ scale: speakerScaleAnim }],
                  }}
                >
                  <SpeakerSoundIcon
                    size={24}
                    color={audioPlaying ? "#4338CA" : "#5856D6"}
                  />
                </Animated.View>
              </TouchableOpacity>
            </View>

            {/* Speech bubble downward pointer tail */}
            <View style={styles.speechBubbleTail} />
          </View>

          {/* =============================================================== */}
          {/* AUDIO LESSON CONTROLS (Camera, Mic, Subtitles, End Call)        */}
          {/* =============================================================== */}
          <View style={styles.controlsRow}>
            {/* Control 1: Camera */}
            <View style={styles.controlColumn}>
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={handleToggleCamera}
                style={[
                  styles.controlRoundButton,
                  !isCameraOn && styles.controlButtonMuted,
                ]}
                accessibilityRole="button"
                accessibilityLabel="Camera"
              >
                <CameraControlIcon
                  size={24}
                  color={isCameraOn ? "#1E293B" : "#9CA3AF"}
                />
              </TouchableOpacity>
              <Text style={styles.controlLabelText}>Camera</Text>
            </View>

            {/* Control 2: Mic (Interactive speaking practice) */}
            <View style={styles.controlColumn}>
              <Animated.View
                style={{
                  transform: [{ scale: micPulseAnim }],
                }}
              >
                <TouchableOpacity
                  activeOpacity={0.8}
                  onPress={handleToggleMic}
                  style={[
                    styles.controlRoundButton,
                    isListening && styles.controlMicActive,
                  ]}
                  accessibilityRole="button"
                  accessibilityLabel="Microphone"
                >
                  <MicControlIcon
                    size={24}
                    color={isListening ? "#6C4EF5" : "#1E293B"}
                  />
                </TouchableOpacity>
              </Animated.View>
              <Text style={styles.controlLabelText}>
                {isListening ? "Listening..." : "Mic"}
              </Text>
            </View>

            {/* Control 3: Subtitles */}
            <View style={styles.controlColumn}>
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => setSubtitlesVisible(true)}
                style={[
                  styles.controlRoundButton,
                  subtitlesVisible && styles.controlSubtitlesActive,
                ]}
                accessibilityRole="button"
                accessibilityLabel="Subtitles"
              >
                <SubtitlesControlIcon
                  size={24}
                  color={subtitlesVisible ? "#5856D6" : "#1E293B"}
                />
              </TouchableOpacity>
              <Text style={styles.controlLabelText}>Subtitles</Text>
            </View>

            {/* Control 4: End Call */}
            <View style={styles.controlColumn}>
              <TouchableOpacity
                activeOpacity={0.85}
                onPress={handleEndCall}
                style={styles.endCallRoundButton}
                accessibilityRole="button"
                accessibilityLabel="End Call"
              >
                <EndCallPhoneIcon size={26} color="#FFFFFF" />
              </TouchableOpacity>
              <Text style={styles.controlLabelText}>End Call</Text>
            </View>
          </View>

          {/* =============================================================== */}
          {/* LESSON FEEDBACK CARD (Speaking, Pronunciation, Grammar)         */}
          {/* =============================================================== */}
          <View style={styles.feedbackCard}>
            {/* Column 1: Speaking */}
            <View style={styles.feedbackColumn}>
              <Text style={styles.feedbackLabel}>Speaking</Text>
              <Text style={[styles.feedbackValue, { color: "#22C55E" }]}>
                {feedbackStats.speaking}
              </Text>
            </View>

            <View style={styles.feedbackDivider} />

            {/* Column 2: Pronunciation */}
            <View style={styles.feedbackColumn}>
              <Text style={styles.feedbackLabel}>Pronunciation</Text>
              <Text style={[styles.feedbackValue, { color: "#3B82F6" }]}>
                {feedbackStats.pronunciation}
              </Text>
            </View>

            <View style={styles.feedbackDivider} />

            {/* Column 3: Grammar */}
            <View style={styles.feedbackColumn}>
              <Text style={styles.feedbackLabel}>Grammar</Text>
              <Text style={[styles.feedbackValue, { color: "#5856D6" }]}>
                {feedbackStats.grammar}
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* =================================================================== */}
      {/* 3. SUBTITLES & LESSON CONTEXT MODAL                                 */}
      {/* =================================================================== */}
      <Modal
        visible={subtitlesVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setSubtitlesVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalSheet}>
            {/* Modal Header */}
            <View style={styles.modalHeaderRow}>
              <View style={styles.modalTitleGroup}>
                <Text style={styles.modalTitle}>{lessonTitle}</Text>
                <Text style={styles.modalSubtitle}>
                  {languageName} • Audio Lesson Practice
                </Text>
              </View>
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() => setSubtitlesVisible(false)}
                style={styles.modalCloseButton}
              >
                <Text style={styles.modalCloseText}>✕</Text>
              </TouchableOpacity>
            </View>

            <ScrollView
              showsVerticalScrollIndicator={false}
              style={styles.modalScrollArea}
            >
              {/* AI Teacher Scenario & Context */}
              {lesson?.aiTeacherPrompt && (
                <View style={styles.contextCard}>
                  <Text style={styles.contextHeader}>
                    AI Teacher: {lesson.aiTeacherPrompt.teacherName}
                  </Text>
                  <Text style={styles.contextPersonality}>
                    {lesson.aiTeacherPrompt.personality}
                  </Text>
                  <View style={styles.scenarioBox}>
                    <Text style={styles.scenarioLabel}>Scenario:</Text>
                    <Text style={styles.scenarioText}>
                      {lesson.aiTeacherPrompt.scenario}
                    </Text>
                  </View>
                </View>
              )}

              {/* Lesson Goals */}
              {lesson?.goals && lesson.goals.length > 0 && (
                <View style={styles.sectionContainer}>
                  <Text style={styles.sectionHeader}>Lesson Goals</Text>
                  {lesson.goals.map((goal, idx) => (
                    <View key={idx} style={styles.goalRow}>
                      <View style={styles.goalBullet} />
                      <Text style={styles.goalText}>{goal}</Text>
                    </View>
                  ))}
                </View>
              )}

              {/* Lesson Target Phrases */}
              <View style={styles.sectionContainer}>
                <Text style={styles.sectionHeader}>Practice Phrases</Text>
                {currentPhrases.map((phraseItem, index) => {
                  const isSelected = index === activePhraseIndex;
                  return (
                    <TouchableOpacity
                      key={phraseItem.id || index}
                      activeOpacity={0.85}
                      onPress={() => handleSelectPhrase(phraseItem, index)}
                      style={[
                        styles.phraseCard,
                        isSelected && styles.phraseCardSelected,
                      ]}
                    >
                      <View style={styles.phraseContent}>
                        <Text style={styles.phraseTargetText}>
                          {phraseItem.phrase}
                        </Text>
                        {phraseItem.phonetic && (
                          <Text style={styles.phrasePhoneticText}>
                            /{phraseItem.phonetic}/
                          </Text>
                        )}
                        <Text style={styles.phraseTranslationText}>
                          {phraseItem.translation}
                        </Text>
                      </View>
                      <View style={styles.phraseSpeakerPill}>
                        <SpeakerSoundIcon
                          size={18}
                          color={isSelected ? "#5856D6" : "#6B7280"}
                        />
                      </View>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </ScrollView>

            {/* Modal Bottom Action Button */}
            <TouchableOpacity
              activeOpacity={0.88}
              onPress={() => setSubtitlesVisible(false)}
              style={styles.modalActionButton}
            >
              <Text style={styles.modalActionText}>Continue Practice</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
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
  headerLeftGroup: {
    flexDirection: "row",
    alignItems: "center",
  },
  backButton: {
    width: 36,
    height: 36,
    alignItems: "flex-start",
    justifyContent: "center",
  },
  headerTitleContainer: {
    marginLeft: 4,
  },
  headerTitle: {
    fontFamily: "Poppins-Bold",
    fontSize: 18,
    color: "#0D132B",
  },
  onlineBadgeRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 1,
  },
  onlineIndicatorDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#22C55E",
    marginRight: 6,
  },
  onlineStatusText: {
    fontFamily: "Poppins-Medium",
    fontSize: 12,
    color: "#6B7280",
  },
  headerRightGroup: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  headerPillButton: {
    width: 38,
    height: 34,
    borderRadius: 17,
    borderWidth: 1.2,
    borderColor: "#E5E7EB",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFFFFF",
  },
  headerPillInactive: {
    borderColor: "#E5E7EB",
    backgroundColor: "#F9FAFB",
    opacity: 0.6,
  },
  headerCounterBadge: {
    paddingHorizontal: 12,
    height: 34,
    borderRadius: 17,
    borderWidth: 1.2,
    borderColor: "#E5E7EB",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFFFFF",
  },
  headerCounterText: {
    fontFamily: "Poppins-Bold",
    fontSize: 14,
    color: "#0D132B",
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 4,
    paddingBottom: 24,
    alignItems: "center",
  },
  mainCallCard: {
    width: "100%",
    maxWidth: 420,
    aspectRatio: 618 / 1017,
    borderRadius: 32,
    overflow: "hidden",
    position: "relative",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    shadowColor: "#0D132B",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 4,
  },
  cardBackgroundImage: {
    width: "100%",
    height: "100%",
    position: "absolute",
    top: 0,
    left: 0,
  },
  studentPipMutedOverlay: {
    position: "absolute",
    top: "2.6%",
    right: "3.5%",
    width: "26%",
    height: "24%",
    borderRadius: 18,
    borderWidth: 2.2,
    borderColor: "#FFFFFF",
    backgroundColor: "rgba(15, 23, 42, 0.85)",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 5,
  },
  studentPipMutedEmoji: {
    fontSize: 22,
    marginBottom: 4,
  },
  studentPipMutedText: {
    fontFamily: "Poppins-Medium",
    fontSize: 11,
    color: "#FFFFFF",
  },
  speechBubbleWrapper: {
    position: "absolute",
    top: "51.5%",
    left: 20,
    right: 20,
    zIndex: 10,
  },
  speechBubbleCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    paddingHorizontal: 20,
    paddingVertical: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    shadowColor: "#0D132B",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 4,
  },
  speechBubbleTextGroup: {
    flex: 1,
    paddingRight: 10,
  },
  speechBubbleTargetText: {
    fontFamily: "Poppins-Bold",
    fontSize: 17,
    color: "#0D132B",
  },
  speechBubbleTranslationText: {
    fontFamily: "Poppins-Regular",
    fontSize: 14,
    color: "#1F2937",
    marginTop: 2,
  },
  speakerButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  speechBubbleTail: {
    position: "absolute",
    bottom: -8,
    right: 32,
    width: 0,
    height: 0,
    borderLeftWidth: 8,
    borderRightWidth: 8,
    borderTopWidth: 10,
    borderLeftColor: "transparent",
    borderRightColor: "transparent",
    borderTopColor: "#FFFFFF",
  },
  controlsRow: {
    position: "absolute",
    bottom: "17%",
    left: 12,
    right: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    zIndex: 10,
  },
  controlColumn: {
    alignItems: "center",
  },
  controlRoundButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#0D132B",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 4,
  },
  controlButtonMuted: {
    backgroundColor: "#F3F4F6",
  },
  controlMicActive: {
    borderWidth: 2.5,
    borderColor: "#6C4EF5",
    backgroundColor: "#F3EFFF",
  },
  controlSubtitlesActive: {
    borderWidth: 2,
    borderColor: "#5856D6",
  },
  endCallRoundButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#EF4444",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#EF4444",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  controlLabelText: {
    fontFamily: "Poppins-Medium",
    fontSize: 12,
    color: "#FFFFFF",
    marginTop: 6,
    textAlign: "center",
    textShadowColor: "rgba(0, 0, 0, 0.25)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  feedbackCard: {
    position: "absolute",
    bottom: 18,
    left: 16,
    right: 16,
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    paddingVertical: 14,
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    shadowColor: "#0D132B",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
    zIndex: 10,
  },
  feedbackColumn: {
    flex: 1,
    alignItems: "center",
  },
  feedbackLabel: {
    fontFamily: "Poppins-Medium",
    fontSize: 13,
    color: "#0D132B",
    marginBottom: 2,
  },
  feedbackValue: {
    fontFamily: "Poppins-SemiBold",
    fontSize: 15,
  },
  feedbackDivider: {
    width: 1,
    height: 32,
    backgroundColor: "#EEF0F7",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(13, 19, 43, 0.45)",
    justifyContent: "flex-end",
  },
  modalSheet: {
    backgroundColor: "#FFFFFF",
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingHorizontal: 22,
    paddingTop: 20,
    paddingBottom: 36,
    maxHeight: "85%",
  },
  modalHeaderRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingBottom: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
  },
  modalTitleGroup: {
    flex: 1,
    paddingRight: 10,
  },
  modalTitle: {
    fontFamily: "Poppins-Bold",
    fontSize: 19,
    color: "#0D132B",
  },
  modalSubtitle: {
    fontFamily: "Poppins-Regular",
    fontSize: 13,
    color: "#6B7280",
    marginTop: 2,
  },
  modalCloseButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#F3F4F6",
    alignItems: "center",
    justifyContent: "center",
  },
  modalCloseText: {
    fontFamily: "Poppins-Bold",
    fontSize: 15,
    color: "#6B7280",
  },
  modalScrollArea: {
    marginTop: 12,
    marginBottom: 16,
  },
  contextCard: {
    backgroundColor: "#F8F9FE",
    borderRadius: 18,
    padding: 16,
    marginBottom: 16,
  },
  contextHeader: {
    fontFamily: "Poppins-Bold",
    fontSize: 15,
    color: "#1E293B",
  },
  contextPersonality: {
    fontFamily: "Poppins-Regular",
    fontSize: 13,
    color: "#64748B",
    marginTop: 2,
    marginBottom: 10,
  },
  scenarioBox: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  scenarioLabel: {
    fontFamily: "Poppins-SemiBold",
    fontSize: 12,
    color: "#6C4EF5",
    marginBottom: 2,
  },
  scenarioText: {
    fontFamily: "Poppins-Regular",
    fontSize: 13,
    color: "#334155",
    lineHeight: 18,
  },
  sectionContainer: {
    marginBottom: 18,
  },
  sectionHeader: {
    fontFamily: "Poppins-Bold",
    fontSize: 15,
    color: "#0D132B",
    marginBottom: 10,
  },
  goalRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 8,
  },
  goalBullet: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#6C4EF5",
    marginTop: 6,
    marginRight: 10,
  },
  goalText: {
    flex: 1,
    fontFamily: "Poppins-Regular",
    fontSize: 13,
    color: "#475569",
    lineHeight: 19,
  },
  phraseCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    borderWidth: 1.2,
    borderColor: "#E5E7EB",
    padding: 14,
    marginBottom: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  phraseCardSelected: {
    borderColor: "#6C4EF5",
    backgroundColor: "#F8F9FE",
  },
  phraseContent: {
    flex: 1,
    paddingRight: 10,
  },
  phraseTargetText: {
    fontFamily: "Poppins-SemiBold",
    fontSize: 15,
    color: "#0D132B",
  },
  phrasePhoneticText: {
    fontFamily: "Poppins-Regular",
    fontSize: 12,
    color: "#8B95A5",
    marginTop: 1,
  },
  phraseTranslationText: {
    fontFamily: "Poppins-Regular",
    fontSize: 13,
    color: "#4B5563",
    marginTop: 2,
  },
  phraseSpeakerPill: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: "#F3EFFF",
    alignItems: "center",
    justifyContent: "center",
  },
  modalActionButton: {
    backgroundColor: "#6C4EF5",
    height: 50,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#6C4EF5",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 3,
  },
  modalActionText: {
    fontFamily: "Poppins-Bold",
    fontSize: 15,
    color: "#FFFFFF",
  },
});
