import type { ReminderContext } from "../types";

/** One short Bangla line for the user's main goal, used in fallback messages. */
export function describeGoal(context: ReminderContext | null) {
  if (!context) return "আজকের লেসনটা শেষ করা";
  if (context.motivation) return context.motivation;
  if (context.planGoals.length > 0) return context.planGoals[0];
  return `দিনে ${context.dailyGoal}টা লেসন`;
}

/** Changes only when the goal or the current module changes, not on every finished lesson. */
export function getContextKey(context: ReminderContext | null) {
  if (!context) return "none";

  const moduleTitle = context.currentModule ? context.currentModule.moduleTitle : "";
  return [context.dailyGoal, context.motivation, context.planGoals.join("|"), moduleTitle].join("::");
}
