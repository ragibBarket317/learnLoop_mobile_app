import { StyleSheet, Text } from "react-native";

import { colors, fontSize } from "@/config/theme";
import { useReminderPermissions } from "../../hooks/use-reminder-permissions";
import type { LastRefresh } from "../../lib/message-batch-storage";
import type { ReminderPermissionState } from "../../lib/reminder-permissions";
import type { MessageBatch } from "../../types";

type DebugStatusProps = {
  batch: MessageBatch | null;
  lastRefresh: LastRefresh | null;
};

/** Plain facts for finding out why a reminder didn't come. */
export function DebugStatus({ batch, lastRefresh }: DebugStatusProps) {
  const { permissions } = useReminderPermissions();

  return (
    <>
      <Text style={styles.info}>{describePermissions(permissions)}</Text>
      <Text style={styles.info}>{describeBatch(batch)}</Text>
      {batch?.error ? <Text style={styles.error}>Groq error: {batch.error}</Text> : null}
      <Text style={styles.info}>{describeLastRefresh(lastRefresh)}</Text>
      {lastRefresh?.error ? <Text style={styles.error}>Scheduling error: {lastRefresh.error}</Text> : null}
    </>
  );
}

function describePermissions(permissions: ReminderPermissionState | null) {
  if (!permissions) return "Permissions: unknown";

  const notifications = permissions.notificationsAllowed ? "on" : "OFF";
  const exactAlarms = permissions.exactAlarmsAllowed ? "on" : "OFF (reminders may come late)";
  const fullScreen = permissions.fullScreenAllowed ? "on" : "OFF";
  return `Notifications: ${notifications} · Exact alarms: ${exactAlarms} · Full screen: ${fullScreen}`;
}

function describeBatch(batch: MessageBatch | null) {
  if (!batch) return "No messages written yet.";
  return `Messages written on ${batch.generatedOn} by ${batch.source}, ${batch.days.length} days.`;
}

function describeLastRefresh(lastRefresh: LastRefresh | null) {
  if (!lastRefresh) return "Never scheduled yet.";
  return `Last scheduled: ${new Date(lastRefresh.at).toLocaleString("en-US")}`;
}

const styles = StyleSheet.create({
  info: {
    fontSize: fontSize.sm,
    color: colors.mutedForeground,
  },
  error: {
    fontSize: fontSize.sm,
    color: colors.destructive,
  },
});
