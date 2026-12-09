import { XP_REWARDS } from "@/features/habits/lib/level";
import type { CompleteLessonResult } from "../types";
import {
  courseDoneMessage,
  dailyGoalMessage,
  lessonDoneMessage,
  moduleDoneMessage,
  newBadgeMessage,
  type CompletionMessage,
} from "./completion-messages";

/** Picks the biggest win to celebrate: course, then module, then daily goal, then the lesson. */
export function getCompletionMessage(result: CompleteLessonResult): CompletionMessage {
  let message: CompletionMessage;

  if (result.courseCompleted) {
    message = courseDoneMessage(result.xpEarned);
  } else if (result.completedModule) {
    const { title, finishedOnTime } = result.completedModule;
    message = moduleDoneMessage(result.xpEarned, title, finishedOnTime, XP_REWARDS.moduleOnTime);
  } else if (result.dailyGoalReached) {
    message = dailyGoalMessage(result.xpEarned, result.streak);
  } else {
    message = lessonDoneMessage(result.xpEarned);
  }

  const badgeLines = result.newBadges.map(newBadgeMessage);
  if (badgeLines.length === 0) return message;

  return { title: message.title, description: [message.description, ...badgeLines].join("\n") };
}
