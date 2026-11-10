import { posthog } from "@/lib/posthog";

type LearningStartedLog = {
  entryPoint: string;
  languageId: string;
  unitNumber: number;
  level: string | number;
};

type DailyPlanItemToggledLog = {
  planItemId: string;
  planItemType: string;
  completed: boolean;
};

export const posthogLog = {
  onboardingStarted() {
    posthog?.logger.info("onboarding_started", { event: "onboarding_started" });
  },
  learningStarted({
    entryPoint,
    languageId,
    unitNumber,
    level,
  }: LearningStartedLog) {
    posthog?.logger.info("learning_started", {
      event: "learning_started",
      entry_point: entryPoint,
      language_id: languageId,
      unit_number: unitNumber,
      level,
    });
  },
  dailyPlanItemToggled({
    planItemId,
    planItemType,
    completed,
  }: DailyPlanItemToggledLog) {
    posthog?.logger.info("daily_plan_item_toggled", {
      event: "daily_plan_item_toggled",
      plan_item_id: planItemId,
      plan_item_type: planItemType,
      completed,
    });
  },
};
