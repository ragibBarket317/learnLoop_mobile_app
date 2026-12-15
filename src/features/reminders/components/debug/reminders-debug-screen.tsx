import { useCallback, useEffect, useState } from "react";
import { Platform, StyleSheet, Text } from "react-native";

import { EmptyState } from "@/components/shared/empty-state";
import { ScreenScrollView } from "@/components/shared/screen-scroll-view";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { colors, fontSize } from "@/config/theme";
import { useToast } from "@/hooks/use-toast";
import { loadLastRefresh, loadMessageBatch, type LastRefresh } from "../../lib/message-batch-storage";
import { refreshReminders } from "../../lib/refresh-reminders";
import { listScheduledReminders, scheduleTestFullScreenReminder } from "../../lib/schedule-reminders";
import type { MessageBatch, ScheduledReminder } from "../../types";
import { DebugStatus } from "./debug-status";
import { ScheduledReminderRow } from "./scheduled-reminder-row";

type DebugData = {
  reminders: ScheduledReminder[];
  batch: MessageBatch | null;
  lastRefresh: LastRefresh | null;
};

const emptyDebugData: DebugData = { reminders: [], batch: null, lastRefresh: null };

/** Hidden tools for checking reminders: write new texts now, list what is scheduled, fire a test alarm. */
export function RemindersDebugScreen() {
  const toast = useToast();
  const [data, setData] = useState<DebugData>(emptyDebugData);
  const [isRegenerating, setIsRegenerating] = useState(false);

  const reload = useCallback(async () => {
    setData(await loadDebugData());
  }, []);

  useEffect(() => {
    loadDebugData().then(setData);
  }, []);

  async function regenerate() {
    setIsRegenerating(true);
    try {
      await refreshReminders({ regenerate: true });
      toast.success("নতুন ৭ দিনের মেসেজ রেডি ✨");
    } catch (error) {
      toast.error(error);
    } finally {
      setIsRegenerating(false);
      await reload();
    }
  }

  async function sendTest() {
    try {
      await scheduleTestFullScreenReminder();
      toast.info("১০ সেকেন্ড পরে অ্যালার্ম আসবে। ফোন লক করে দেখো 🔒");
    } catch (error) {
      toast.error(error);
    }
    await reload();
  }

  if (Platform.OS !== "android") {
    return <EmptyState title="শুধু Android এ" description="এই টুলগুলো ফোনের Android অ্যাপে খোলো।" />;
  }

  return (
    <ScreenScrollView onRefresh={reload}>
      <Card style={styles.card}>
        <DebugStatus batch={data.batch} lastRefresh={data.lastRefresh} />
        <Button title="Regenerate now" loadingTitle="Writing messages" isLoading={isRegenerating} onPress={regenerate} />
        <Button title="Test full screen in 10s" variant="outline" onPress={sendTest} />
      </Card>
      <Card style={styles.card}>
        <Text style={styles.heading}>Scheduled ({data.reminders.length})</Text>
        {data.reminders.length === 0 ? <Text style={styles.info}>কিছুই শিডিউল নেই। &quot;Regenerate now&quot; চাপো।</Text> : null}
        {data.reminders.map((reminder) => (
          <ScheduledReminderRow key={reminder.id} reminder={reminder} />
        ))}
      </Card>
    </ScreenScrollView>
  );
}

async function loadDebugData(): Promise<DebugData> {
  if (Platform.OS !== "android") return emptyDebugData;

  const [reminders, batch, lastRefresh] = await Promise.all([
    listScheduledReminders(),
    loadMessageBatch(),
    loadLastRefresh(),
  ]);
  return { reminders, batch, lastRefresh };
}

const styles = StyleSheet.create({
  card: {
    gap: 12,
  },
  heading: {
    fontSize: fontSize.lg,
    fontWeight: "700",
    color: colors.foreground,
  },
  info: {
    fontSize: fontSize.sm,
    color: colors.mutedForeground,
  },
});
