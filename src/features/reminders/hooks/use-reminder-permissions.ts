import { useEffect, useState } from "react";
import { AppState } from "react-native";

import { getReminderPermissionState, type ReminderPermissionState } from "../lib/reminder-permissions";

/** Reads the permissions again when the user comes back from the system settings screen. */
export function useReminderPermissions() {
  const [permissions, setPermissions] = useState<ReminderPermissionState | null>(null);

  useEffect(() => {
    function reload() {
      getReminderPermissionState()
        .then(setPermissions)
        .catch(() => setPermissions(null));
    }

    reload();

    const subscription = AppState.addEventListener("change", (state) => {
      if (state === "active") reload();
    });
    return () => subscription.remove();
  }, []);

  return { permissions, setPermissions };
}
