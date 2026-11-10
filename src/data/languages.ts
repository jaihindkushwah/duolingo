import { Language } from "@/types/learning";

export const SUPPORTED_LANGUAGES: Language[] = [
  {
    id: "es",
    code: "es",
    name: "Spanish",
    nativeName: "Español",
    flagEmoji: "🇪🇸",
    description: "Learn vibrant Spanish for travel, conversations, and business across 21 countries.",
    totalLearners: "28.4M learners",
    level: "Beginner A1",
    themeColor: "#FF9600",
    defaultVoice: {
      name: "Sofia",
      gender: "female",
      accent: "Castilian / Neutral Latin",
    },
  },
  {
    id: "fr",
    code: "fr",
    name: "French",
    nativeName: "Français",
    flagEmoji: "🇫🇷",
    description: "Speak the language of culture, cuisine, literature, and international romance.",
    totalLearners: "19.4M learners",
    level: "Beginner A1",
    themeColor: "#1CB0F6",
    defaultVoice: {
      name: "Camille",
      gender: "female",
      accent: "Metropolitan French",
    },
  },
  {
    id: "ja",
    code: "ja",
    name: "Japanese",
    nativeName: "日本語",
    flagEmoji: "🇯🇵",
    description: "Explore the writing systems, polite speech, and everyday culture of Japan.",
    totalLearners: "12.7M learners",
    level: "Beginner A1",
    themeColor: "#FF4B4B",
    defaultVoice: {
      name: "Hana",
      gender: "female",
      accent: "Tokyo Standard",
    },
  },
  {
    id: "ko",
    code: "ko",
    name: "Korean",
    nativeName: "한국어",
    flagEmoji: "🇰🇷",
    description: "Learn Hangul, everyday honorifics, K-culture expressions, and conversational Korean.",
    totalLearners: "9.3M learners",
    level: "Beginner A1",
    themeColor: "#FF4B4B",
    defaultVoice: {
      name: "Minho",
      gender: "male",
      accent: "Seoul Standard",
    },
  },
  {
    id: "de",
    code: "de",
    name: "German",
    nativeName: "Deutsch",
    flagEmoji: "🇩🇪",
    description: "Build a solid foundation in Europe's most widely spoken native tongue.",
    totalLearners: "8.1M learners",
    level: "Beginner A1",
    themeColor: "#58CC02",
    defaultVoice: {
      name: "Lukas",
      gender: "male",
      accent: "Standard German (Hochdeutsch)",
    },
  },
  {
    id: "zh",
    code: "zh",
    name: "Chinese",
    nativeName: "中文",
    flagEmoji: "🇨🇳",
    description: "Master essential Mandarin tones, pinyin, and common characters for practical conversations.",
    totalLearners: "7.4M learners",
    level: "Beginner A1",
    themeColor: "#FF9600",
    defaultVoice: {
      name: "Lin",
      gender: "female",
      accent: "Standard Mandarin",
    },
  },
  {
    id: "it",
    code: "it",
    name: "Italian",
    nativeName: "Italiano",
    flagEmoji: "🇮🇹",
    description: "Express yourself with expressive gestures, melodious words, and culinary arts.",
    totalLearners: "9.7M learners",
    level: "Beginner A1",
    themeColor: "#CE82FF",
    defaultVoice: {
      name: "Marco",
      gender: "male",
      accent: "Standard Italian",
    },
  },
];

export const DEFAULT_LANGUAGE_ID = "es";

export const getLanguageById = (id: string): Language | undefined => {
  return SUPPORTED_LANGUAGES.find((lang) => lang.id === id);
};

export const getLanguageOrDefault = (id?: string | null): Language => {
  if (!id) return SUPPORTED_LANGUAGES[0];
  return getLanguageById(id) || SUPPORTED_LANGUAGES[0];
};
