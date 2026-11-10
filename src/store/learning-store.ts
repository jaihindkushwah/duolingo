import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { safeAsyncStorage } from "./language-store";

export interface TodayPlanItem {
  id: string;
  type: "lesson" | "conversation" | "vocabulary";
  title: string;
  subtitle: string;
  completed: boolean;
  route: "/learn" | "/chat" | "/ai-teacher";
}

export interface LearningState {
  dailyXp: number;
  dailyGoalXp: number;
  streakDays: number;
  currentUnitNumber: number;
  currentLevel: string;
  todayPlan: TodayPlanItem[];
  completedLessonIds: string[];
  selectedLessonId: string | null;
  hasHydrated: boolean;

  // Actions
  setHasHydrated: (status: boolean) => void;
  togglePlanItem: (id: string) => void;
  addXp: (amount: number) => void;
  setDailyXp: (xp: number) => void;
  setSelectedLessonId: (id: string | null) => void;
  completeLesson: (lessonId: string, xpReward?: number) => void;
  resetDailyGoal: () => void;
}

const DEFAULT_TODAY_PLAN: TodayPlanItem[] = [
  {
    id: "plan-lesson",
    type: "lesson",
    title: "Lesson",
    subtitle: "At the café",
    completed: true,
    route: "/learn",
  },
  {
    id: "plan-conversation",
    type: "conversation",
    title: "AI Conversation",
    subtitle: "Talk about your day",
    completed: false,
    route: "/chat",
  },
  {
    id: "plan-vocabulary",
    type: "vocabulary",
    title: "New words",
    subtitle: "10 words",
    completed: false,
    route: "/learn",
  },
];

export const useLearningStore = create<LearningState>()(
  persist(
    (set) => ({
      dailyXp: 15,
      dailyGoalXp: 20,
      streakDays: 12,
      currentUnitNumber: 3,
      currentLevel: "A1",
      todayPlan: DEFAULT_TODAY_PLAN,
      completedLessonIds: [
        "es-unit-1-lesson-1",
        "es-unit-2-lesson-1",
        "es-unit-3-lesson-1",
        "es-unit-3-lesson-2",
      ],
      selectedLessonId: "es-unit-3-lesson-3",
      hasHydrated: false,

      setHasHydrated: (status: boolean) => set({ hasHydrated: status }),

      setSelectedLessonId: (id: string | null) =>
        set({
          selectedLessonId: id,
        }),

      togglePlanItem: (id: string) =>
        set((state) => ({
          todayPlan: state.todayPlan.map((item) =>
            item.id === id ? { ...item, completed: !item.completed } : item
          ),
        })),

      addXp: (amount: number) =>
        set((state) => ({
          dailyXp: Math.min(state.dailyGoalXp, state.dailyXp + amount),
        })),

      setDailyXp: (xp: number) =>
        set({
          dailyXp: Math.max(0, xp),
        }),

      completeLesson: (lessonId: string, xpReward: number = 10) =>
        set((state) => {
          const alreadyCompleted = state.completedLessonIds.includes(lessonId);
          const nextCompleted = alreadyCompleted
            ? state.completedLessonIds
            : [...state.completedLessonIds, lessonId];
          const newXp = alreadyCompleted
            ? state.dailyXp
            : Math.min(state.dailyGoalXp, state.dailyXp + xpReward);

          return {
            completedLessonIds: nextCompleted,
            dailyXp: newXp,
          };
        }),

      resetDailyGoal: () =>
        set({
          dailyXp: 0,
          todayPlan: DEFAULT_TODAY_PLAN.map((item) => ({
            ...item,
            completed: false,
          })),
        }),
    }),
    {
      name: "learning-storage",
      storage: createJSONStorage(() => safeAsyncStorage),
      partialize: (state) => ({
        dailyXp: state.dailyXp,
        dailyGoalXp: state.dailyGoalXp,
        streakDays: state.streakDays,
        currentUnitNumber: state.currentUnitNumber,
        currentLevel: state.currentLevel,
        todayPlan: state.todayPlan,
        completedLessonIds: state.completedLessonIds,
        selectedLessonId: state.selectedLessonId,
      }),
      onRehydrateStorage: () => () => {
        useLearningStore.setState({ hasHydrated: true });
      },
    }
  )
);
