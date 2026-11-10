/**
 * Learning Content System Types
 * 
 * Defines all data structures for languages, units, lessons,
 * activities, vocabulary, phrases, and AI Vision Agent teacher prompts.
 */

export type LanguageCode = "es" | "fr" | "de" | "ja" | "it" | "ko" | "zh";

export interface LanguageVoice {
  name: string;
  gender: "female" | "male";
  accent: string;
}

export interface Language {
  id: string; // e.g., 'es'
  code: LanguageCode | string;
  name: string; // e.g., 'Spanish'
  nativeName: string; // e.g., 'Español'
  flagEmoji: string; // e.g., '🇪🇸'
  description: string;
  totalLearners: string; // e.g., '34.2M learners'
  level: string; // e.g., 'Beginner A1'
  themeColor: string; // Primary hex brand color
  defaultVoice: LanguageVoice;
}

export type PartOfSpeech =
  | "noun"
  | "verb"
  | "adjective"
  | "greeting"
  | "phrase"
  | "pronoun"
  | "adverb"
  | "preposition"
  | "other";

export interface VocabularyItem {
  id: string;
  word: string;
  translation: string;
  phonetic?: string;
  partOfSpeech: PartOfSpeech;
  gender?: "masculine" | "feminine" | "neuter";
  exampleSentence: string;
  exampleTranslation: string;
  audioText?: string;
}

export interface PhraseBreakdown {
  word: string;
  meaning: string;
}

export interface PhraseItem {
  id: string;
  phrase: string;
  translation: string;
  phonetic?: string;
  context?: string;
  breakdown?: PhraseBreakdown[];
}

export type LessonType =
  | "standard" // Multi-exercise quiz/challenge lesson
  | "audio_tutor" // Stream Vision Agent interactive audio/video conversation
  | "vocabulary_review" // Rapid vocabulary repetition
  | "story"; // Interactive reading & comprehension

export type ActivityType =
  | "multiple_choice"
  | "translate"
  | "word_bank"
  | "match_pairs"
  | "listen_and_select"
  | "speech_practice";

export interface BaseActivity {
  id: string;
  type: ActivityType;
  question: string;
  prompt?: string;
  hint?: string;
  xpReward?: number;
}

export interface MultipleChoiceActivity extends BaseActivity {
  type: "multiple_choice";
  options: string[];
  correctAnswer: string;
  explanation?: string;
}

export interface TranslateActivity extends BaseActivity {
  type: "translate";
  sourceText: string;
  sourceLanguage: string;
  targetLanguage: string;
  acceptableAnswers: string[];
  audioText?: string;
}

export interface WordBankActivity extends BaseActivity {
  type: "word_bank";
  sourceSentence: string;
  wordOptions: string[];
  correctOrder: string[];
  translation: string;
}

export interface PairItem {
  id: string;
  left: string;
  right: string;
}

export interface MatchPairsActivity extends BaseActivity {
  type: "match_pairs";
  pairs: PairItem[];
}

export interface ListeningActivity extends BaseActivity {
  type: "listen_and_select";
  audioText: string;
  options: string[];
  correctAnswer: string;
}

export interface SpeechPracticeActivity extends BaseActivity {
  type: "speech_practice";
  phraseToSpeak: string;
  phonetic?: string;
  translation: string;
  acceptableVariations?: string[];
}

export type Activity =
  | MultipleChoiceActivity
  | TranslateActivity
  | WordBankActivity
  | MatchPairsActivity
  | ListeningActivity
  | SpeechPracticeActivity;

/**
 * AI Teacher Prompt Configuration for future audio/video Vision Agent lessons
 * Powered by Stream Vision Agents & Realtime AI
 */
export interface SuggestedResponse {
  text: string;
  translation: string;
}

export interface AITeacherPrompt {
  teacherName: string;
  personality: string;
  avatarUrl?: string;
  scenario: string;
  systemPrompt: string;
  firstMessage: string;
  firstMessageTranslation: string;
  targetVocabulary: string[];
  targetPhrases: string[];
  suggestedStudentResponses: SuggestedResponse[];
  completionCriteria: string;
  fallbackTips: string[];
}

export interface Lesson {
  id: string;
  unitId: string;
  languageId: string;
  order: number;
  title: string;
  description: string;
  type: LessonType;
  xpReward: number;
  estimatedMinutes: number;
  goals: string[];
  vocabulary: VocabularyItem[];
  phrases: PhraseItem[];
  activities: Activity[];
  aiTeacherPrompt?: AITeacherPrompt;
  icon?: string;
}

export interface Unit {
  id: string;
  languageId: string;
  unitNumber: number;
  title: string;
  description: string;
  themeColor: string;
  icon: string;
  lessonIds: string[];
  totalXp: number;
}
