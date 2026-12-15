import { useEffect } from "react";
import { AppState, Platform } from "react-native";

import { useAuth } from "@/features/auth/hooks/use-auth";
import { registerBackgroundRefill } from "../lib/background-refill";
import { getReminderPermissionState, requestNotificationPermission } from "../lib/reminder-permissions";
import { refreshReminders } from "../lib/refresh-reminders";

/** Draws nothing. Keeps the phone reminders filled when the app opens and when the goal changes. */
export function ReminderSync() {
  const { user } = useAuth();
  const dailyGoal = user?.dailyGoal;
  const motivation = user?.motivation;

  useEffect(() => {
    if (Platform.OS !== "android") return;

    async function setUpReminders() {
      const permissions = await getReminderPermissionState();
      if (permissions.notificationsUndecided) await requestNotificationPermission();
      await registerBackgroundRefill();
    }

    setUpReminders().catch(() => {});

    const subscription = AppState.addEventListener("change", (state) => {
      if (state === "active") refreshReminders().catch(() => {});
    });
    return () => subscription.remove();
  }, []);

  // Runs when the app opens and again whenever the daily goal or the "why" changes.
  useEffect(() => {
    refreshReminders().catch(() => {});
  }, [dailyGoal, motivation]);

  return null;
}
