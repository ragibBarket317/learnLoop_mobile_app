import { useContext } from "react";

import { ToastContext } from "@/components/shared/toast/toast-context";
import { getErrorMessage } from "@/lib/api-client";

/**
 * Short messages at the bottom of the screen.
 * toast.success("Notes saved"), toast.error(error), toast.info("...")
 */
export function useToast() {
  const context = useContext(ToastContext);

  if (!context) {
    throw new Error("useToast must be used inside <ToastProvider>.");
  }

  const { showToast } = context;

  return {
    success: (title: string, description?: string) => showToast({ title, description, tone: "success" }),
    info: (title: string, description?: string) => showToast({ title, description, tone: "info" }),
    /** Takes a thrown error or a message. */
    error: (error: unknown) => showToast({ title: getErrorMessage(error), tone: "error" }),
  };
}
