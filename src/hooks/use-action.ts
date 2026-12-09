import { useState } from "react";

import { useToast } from "./use-toast";

/**
 * Runs a change (save, delete, ...), shows a toast and tells the screen to reload.
 * Usage:
 *   const { run, isRunning } = useAction(refresh);
 *   run(() => deleteLesson(id), "লেসন মুছে গেছে 🗑️");
 * Returns true when the request worked.
 */
export function useAction(onDone?: () => void) {
  const toast = useToast();
  const [isRunning, setIsRunning] = useState(false);

  async function run(request: () => Promise<unknown>, successMessage?: string) {
    setIsRunning(true);

    try {
      await request();
      if (successMessage) toast.success(successMessage);
      onDone?.();
      return true;
    } catch (error) {
      toast.error(error);
      return false;
    } finally {
      setIsRunning(false);
    }
  }

  return { run, isRunning };
}
