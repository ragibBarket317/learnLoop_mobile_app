import { useCallback, useEffect, useState, type ReactNode } from "react";

import { ToastContext, type ToastMessage } from "./toast-context";
import { ToastView } from "./toast-view";

// Long enough to read two short Bangla lines.
const TOAST_DURATION_MS = 3500;

type ToastProviderProps = {
  children: ReactNode;
};

/** Shows one short message at the bottom of the screen, like the web app's toasts. */
export function ToastProvider({ children }: ToastProviderProps) {
  const [message, setMessage] = useState<ToastMessage | null>(null);

  const showToast = useCallback((nextMessage: ToastMessage) => {
    setMessage(nextMessage);
  }, []);

  useEffect(() => {
    if (!message) return;

    const timer = setTimeout(() => setMessage(null), TOAST_DURATION_MS);
    return () => clearTimeout(timer);
  }, [message]);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      {message ? <ToastView message={message} onClose={() => setMessage(null)} /> : null}
    </ToastContext.Provider>
  );
}
