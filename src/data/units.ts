import { Unit } from "@/types/learning";

export const UNITS: Unit[] = [
  // --- Spanish Units ---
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
    title: "Family & Everyday Life",
    description: "Talk about your family, friends, and everyday routines.",
    themeColor: "#1CB0F6",
    icon: "users",
    lessonIds: [
      "es-unit-3-lesson-1",
    ],
    totalXp: 25,
  },

  // --- French Units ---
  {
    id: "fr-unit-1",
    languageId: "fr",
    unitNumber: 1,
    title: "First Steps & Salutations",
    description: "Learn essential Parisian greetings, polite replies, and fundamental expressions.",
    themeColor: "#1CB0F6",
    icon: "sparkles",
    lessonIds: [
      "fr-unit-1-lesson-1",
      "fr-unit-1-lesson-2",
    ],
    totalXp: 40,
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
    ],
    totalXp: 25,
  },

  // --- German Units ---
  {
    id: "de-unit-1",
    languageId: "de",
    unitNumber: 1,
    title: "Hallo & Willkommen",
    description: "Discover simple greetings, polite phrases, and basic introductions in German.",
    themeColor: "#58CC02",
    icon: "smile",
    lessonIds: [
      "de-unit-1-lesson-1",
      "de-unit-1-lesson-2",
    ],
    totalXp: 35,
  },

  // --- Japanese Units ---
  {
    id: "ja-unit-1",
    languageId: "ja",
    unitNumber: 1,
    title: "First Greetings & Politeness",
    description: "Say hello, bow with respect, and learn the most important Japanese courtesy words.",
    themeColor: "#FF4B4B",
    icon: "sun",
    lessonIds: [
      "ja-unit-1-lesson-1",
    ],
    totalXp: 20,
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
