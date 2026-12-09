import { useState } from "react";

import { useToast } from "@/hooks/use-toast";
import { updateTaskStatus } from "../api";
import type { PlanTask, PlanTaskStatus } from "../types";

/** Moves a plan task to todo, doing or done, then lets the screen load fresh data. */
export function useTaskStatus(onChanged: () => void) {
  const toast = useToast();
  // Only the row being saved shows a spinner.
  const [savingTaskId, setSavingTaskId] = useState<string | null>(null);

  async function setTaskStatus(task: PlanTask, status: PlanTaskStatus) {
    setSavingTaskId(task.id);

    try {
      await updateTaskStatus(task.id, status);
      if (status === "done") toast.success("কাজ খতম! ✅");
      onChanged();
    } catch (error) {
      toast.error(error);
    } finally {
      setSavingTaskId(null);
    }
  }

  return { setTaskStatus, savingTaskId };
}
