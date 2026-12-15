import { getDashboard } from "@/features/dashboard/api";
import { getModuleChallenge } from "@/features/dashboard/lib/get-module-challenge";
import type { ModuleChallenge } from "@/features/dashboard/types";
import { getPlans } from "@/features/plans/api";
import type { ModuleReminderContext, ReminderContext } from "../types";
import { loadCachedContext, saveCachedContext } from "./message-batch-storage";
import { withTimeout } from "./with-timeout";

const API_TIMEOUT_MS = 20 * 1000;

/**
 * Reads the user's goals from the LearnLoop API (MongoDB): daily lesson goal, their "why",
 * active plans and the module they are on. Offline, the last saved context is used instead.
 */
export async function loadReminderContext(): Promise<ReminderContext | null> {
  try {
    const context = await withTimeout(fetchReminderContext(), API_TIMEOUT_MS, "Loading your goals");
    await saveCachedContext(context);
    return context;
  } catch {
    return loadCachedContext();
  }
}

async function fetchReminderContext(): Promise<ReminderContext> {
  const [dashboard, plans] = await Promise.all([getDashboard(), getPlans()]);

  const challenges: ModuleChallenge[] = [];
  for (const course of dashboard.activeCourses) {
    const challenge = getModuleChallenge(course);
    if (challenge) challenges.push(challenge);
  }

  return {
    name: dashboard.user.name,
    dailyGoal: dashboard.user.dailyGoal,
    motivation: dashboard.user.motivation,
    planGoals: plans.filter((plan) => plan.status === "active").map((plan) => plan.goal || plan.title),
    currentStreak: dashboard.user.streak.current,
    lessonsToday: dashboard.today.lessonsDone,
    currentModule: pickMostUrgentModule(challenges),
  };
}

// The module with the closest deadline is the one worth nagging about; without deadlines, the first one.
function pickMostUrgentModule(challenges: ModuleChallenge[]): ModuleReminderContext | null {
  if (challenges.length === 0) return null;

  let mostUrgent = challenges[0];
  for (const challenge of challenges) {
    if (getDaysLeft(challenge) < getDaysLeft(mostUrgent)) mostUrgent = challenge;
  }

  const hasDeadline = mostUrgent.state !== "no_deadline";
  return {
    courseTitle: mostUrgent.courseTitle,
    moduleTitle: mostUrgent.moduleTitle,
    lessonsLeft: mostUrgent.lessonsLeft,
    daysLeft: hasDeadline ? getDaysLeft(mostUrgent) : null,
  };
}

function getDaysLeft(challenge: ModuleChallenge) {
  if (challenge.state === "no_deadline") return Number.POSITIVE_INFINITY;
  return challenge.daysLeft;
}
