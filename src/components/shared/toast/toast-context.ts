import { createContext } from "react";

export type ToastTone = "success" | "error" | "info";

export type ToastMessage = {
  title: string;
  description?: string;
  tone: ToastTone;
};

export type ToastContextValue = {
  showToast: (message: ToastMessage) => void;
};

export const ToastContext = createContext<ToastContextValue | null>(null);
