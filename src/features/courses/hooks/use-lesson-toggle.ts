import { useState } from "react";

import { useAuth } from "@/features/auth/hooks/use-auth";
import { useToast } from "@/hooks/use-toast";
import { completeLesson, uncompleteLesson } from "../api";
import { LESSON_UNDONE_MESSAGE } from "../lib/completion-messages";
import { getCompletionMessage } from "../lib/get-completion-message";
import type { CompleteLessonResult, Lesson } from "../types";

export type CompletedModule = NonNullable<CompleteLessonResult["completedModule"]>;

/**
 * Marks a lesson done (or undoes it) and celebrates with a toast.
 * When the lesson finished a module, `completedModule` is set so the screen can show the award.
 * `onChanged` runs after the server saved it, so the screen can load fresh data.
 */
export function useLessonToggle(onChanged: () => void) {
  const toast = useToast();
  const { refreshUser } = useAuth();
  // The id of the lesson being saved, so only its row shows a spinner.
  const [savingLessonId, setSavingLessonId] = useState<string | null>(null);
  const [completedModule, setCompletedModule] = useState<CompletedModule | null>(null);

  async function toggleLesson(lesson: Lesson) {
    setSavingLessonId(lesson.id);

    try {
      if (lesson.status === "done") {
        await uncompleteLesson(lesson.id);
        toast.info(LESSON_UNDONE_MESSAGE);
      } else {
        const result = await completeLesson(lesson.id);
        const message = getCompletionMessage(result);
        toast.success(message.title, message.description);
        if (result.completedModule) setCompletedModule(result.completedModule);
      }

      onChanged();
      // XP and streak in the header changed too.
      refreshUser();
    } catch (error) {
      toast.error(error);
    } finally {
      setSavingLessonId(null);
    }
  }

  return {
    toggleLesson,
    savingLessonId,
    completedModule,
    closeCompletedModule: () => setCompletedModule(null),
  };
}
