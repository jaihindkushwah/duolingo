import { Unit } from "@/types/learning";

export const UNITS: Unit[] = [
  // =========================================================================
  // SPANISH UNITS
  // =========================================================================
  {
    id: "es-unit-1",
    languageId: "es",
    unitNumber: 1,
    title: "Foundations & Greetings",
    description: "Start speaking immediately: master hello, goodbyes, and polite everyday essentials.",
    themeColor: "#58CC02",
    icon: "hand-wave",
    lessonIds: [
      "es-unit-1-lesson-1",
      "es-unit-1-lesson-2",
      "es-unit-1-lesson-3",
    ],
    totalXp: 50,
  },
  {
    id: "es-unit-2",
    languageId: "es",
    unitNumber: 2,
    title: "Café & Ordering",
    description: "Order drinks and tapas with confidence at a cozy Madrid café with your AI tutor.",
    themeColor: "#FF9600",
    icon: "coffee",
    lessonIds: [
      "es-unit-2-lesson-1",
      "es-unit-2-lesson-2",
    ],
    totalXp: 40,
  },
  {
    id: "es-unit-3",
    languageId: "es",
    unitNumber: 3,
    title: "At the Café",
    description: "Order drinks, chat about daily life, navigate travel, and master everyday conversations.",
    themeColor: "#6C4EF5",
    icon: "coffee",
    lessonIds: [
      "es-unit-3-lesson-1",
      "es-unit-3-lesson-2",
      "es-unit-3-lesson-3",
      "es-unit-3-lesson-4",
      "es-unit-3-lesson-5",
      "es-unit-3-lesson-6",
    ],
    totalXp: 120,
  },

  // =========================================================================
  // FRENCH UNITS
  // =========================================================================
  {
    id: "fr-unit-1",
    languageId: "fr",
    unitNumber: 3,
    title: "At the Café",
    description: "Learn essential Parisian greetings, café etiquette, and everyday city conversations.",
    themeColor: "#1CB0F6",
    icon: "coffee",
    lessonIds: [
      "fr-unit-1-lesson-1",
      "fr-unit-1-lesson-2",
      "fr-unit-1-lesson-3",
      "fr-unit-1-lesson-4",
      "fr-unit-1-lesson-5",
      "fr-unit-1-lesson-6",
    ],
    totalXp: 120,
  },
  {
    id: "fr-unit-2",
    languageId: "fr",
    unitNumber: 2,
    title: "Bistrot & Boulangerie",
    description: "Order fresh pastries, coffee, and delicacies with native pronunciation.",
    themeColor: "#FF9600",
    icon: "utensils",
    lessonIds: [
      "fr-unit-2-lesson-1",
      "fr-unit-2-lesson-2",
      "fr-unit-2-lesson-3",
      "fr-unit-2-lesson-4",
      "fr-unit-2-lesson-5",
      "fr-unit-2-lesson-6",
    ],
    totalXp: 120,
  },

  // =========================================================================
  // GERMAN UNITS
  // =========================================================================
  {
    id: "de-unit-1",
    languageId: "de",
    unitNumber: 3,
    title: "At the Café",
    description: "Discover simple greetings, café ordering, and essential German daily conversations.",
    themeColor: "#58CC02",
    icon: "coffee",
    lessonIds: [
      "de-unit-1-lesson-1",
      "de-unit-1-lesson-2",
      "de-unit-1-lesson-3",
      "de-unit-1-lesson-4",
      "de-unit-1-lesson-5",
      "de-unit-1-lesson-6",
    ],
    totalXp: 120,
  },

  // =========================================================================
  // JAPANESE UNITS
  // =========================================================================
  {
    id: "ja-unit-1",
    languageId: "ja",
    unitNumber: 3,
    title: "At the Café",
    description: "Say hello, order drinks at a kissaten, navigate Tokyo, and learn courteous Japanese.",
    themeColor: "#FF4B4B",
    icon: "coffee",
    lessonIds: [
      "ja-unit-1-lesson-1",
      "ja-unit-1-lesson-2",
      "ja-unit-1-lesson-3",
      "ja-unit-1-lesson-4",
      "ja-unit-1-lesson-5",
      "ja-unit-1-lesson-6",
    ],
    totalXp: 120,
  },

  // =========================================================================
  // KOREAN UNITS
  // =========================================================================
  {
    id: "ko-unit-1",
    languageId: "ko",
    unitNumber: 3,
    title: "At the Café",
    description: "Master Hangul greetings, order iced Americano at a Seoul café, and explore daily life.",
    themeColor: "#FF4B4B",
    icon: "coffee",
    lessonIds: [
      "ko-unit-1-lesson-1",
      "ko-unit-1-lesson-2",
      "ko-unit-1-lesson-3",
      "ko-unit-1-lesson-4",
      "ko-unit-1-lesson-5",
      "ko-unit-1-lesson-6",
    ],
    totalXp: 120,
  },

  // =========================================================================
  // CHINESE UNITS
  // =========================================================================
  {
    id: "zh-unit-1",
    languageId: "zh",
    unitNumber: 3,
    title: "At the Café",
    description: "Learn practical Mandarin greetings, order tea & coffee, and chat about everyday topics.",
    themeColor: "#FF9600",
    icon: "coffee",
    lessonIds: [
      "zh-unit-1-lesson-1",
      "zh-unit-1-lesson-2",
      "zh-unit-1-lesson-3",
      "zh-unit-1-lesson-4",
      "zh-unit-1-lesson-5",
      "zh-unit-1-lesson-6",
    ],
    totalXp: 120,
  },

  // =========================================================================
  // ITALIAN UNITS
  // =========================================================================
  {
    id: "it-unit-1",
    languageId: "it",
    unitNumber: 3,
    title: "At the Café",
    description: "Master Italian greetings, authentic espresso ordering, and expressive daily conversation.",
    themeColor: "#CE82FF",
    icon: "coffee",
    lessonIds: [
      "it-unit-1-lesson-1",
      "it-unit-1-lesson-2",
      "it-unit-1-lesson-3",
      "it-unit-1-lesson-4",
      "it-unit-1-lesson-5",
      "it-unit-1-lesson-6",
    ],
    totalXp: 120,
  },
];

export const getUnitsByLanguage = (languageId: string): Unit[] => {
  return UNITS.filter((unit) => unit.languageId === languageId).sort(
    (a, b) => a.unitNumber - b.unitNumber
  );
};

export const getUnitById = (unitId: string): Unit | undefined => {
  return UNITS.find((unit) => unit.id === unitId);
};
