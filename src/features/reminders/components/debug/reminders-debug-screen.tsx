import { useCallback, useEffect, useState } from "react";
import { Platform, StyleSheet, Text } from "react-native";

import { EmptyState } from "@/components/shared/empty-state";
import { ScreenScrollView } from "@/components/shared/screen-scroll-view";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { colors, fontSize } from "@/config/theme";
import { useToast } from "@/hooks/use-toast";
import { loadMessageBatch } from "../../lib/message-batch-storage";
import { refreshReminders } from "../../lib/refresh-reminders";
import { listScheduledReminders, scheduleTestFullScreenReminder } from "../../lib/schedule-reminders";
import type { MessageBatch, ScheduledReminder } from "../../types";
import { ScheduledReminderRow } from "./scheduled-reminder-row";

/** Hidden tools for checking reminders: write new texts now, list what is scheduled, fire a test alarm. */
export function RemindersDebugScreen() {
  const toast = useToast();
  const [reminders, setReminders] = useState<ScheduledReminder[]>([]);
  const [batch, setBatch] = useState<MessageBatch | null>(null);
  const [isRegenerating, setIsRegenerating] = useState(false);

  const showDebugData = useCallback(([scheduled, savedBatch]: DebugData) => {
    setReminders(scheduled);
    setBatch(savedBatch);
  }, []);

  const reload = useCallback(async () => {
    showDebugData(await loadDebugData());
  }, [showDebugData]);

  useEffect(() => {
    loadDebugData().then(showDebugData);
  }, [showDebugData]);

  async function regenerate() {
    setIsRegenerating(true);
    try {
      await refreshReminders({ regenerate: true });
      await reload();
      toast.success("নতুন ৭ দিনের মেসেজ রেডি ✨");
    } catch (error) {
      toast.error(error);
    } finally {
      setIsRegenerating(false);
    }
  }

  async function sendTest() {
    await scheduleTestFullScreenReminder();
    toast.info("১০ সেকেন্ড পরে অ্যালার্ম আসবে। ফোন লক করে দেখো 🔒");
    await reload();
  }

  if (Platform.OS !== "android") {
    return <EmptyState title="শুধু Android এ" description="এই টুলগুলো ফোনের Android অ্যাপে খোলো।" />;
  }

  return (
    <ScreenScrollView onRefresh={reload}>
      <Card style={styles.card}>
        <Text style={styles.info}>{describeBatch(batch)}</Text>
        {batch?.error ? <Text style={styles.error}>Groq error: {batch.error}</Text> : null}
        <Button title="Regenerate now" loadingTitle="Writing messages" isLoading={isRegenerating} onPress={regenerate} />
        <Button title="Test full screen in 10s" variant="outline" onPress={sendTest} />
      </Card>
      <Card style={styles.card}>
        <Text style={styles.heading}>Scheduled ({reminders.length})</Text>
        {reminders.length === 0 ? <Text style={styles.info}>কিছুই শিডিউল নেই। &quot;Regenerate now&quot; চাপো।</Text> : null}
        {reminders.map((reminder) => (
          <ScheduledReminderRow key={reminder.id} reminder={reminder} />
        ))}
      </Card>
    </ScreenScrollView>
  );
}

type DebugData = [ScheduledReminder[], MessageBatch | null];

function loadDebugData(): Promise<DebugData> {
  if (Platform.OS !== "android") return Promise.resolve([[], null]);
  return Promise.all([listScheduledReminders(), loadMessageBatch()]);
}

function describeBatch(batch: MessageBatch | null) {
  if (!batch) return "এখনো কোনো মেসেজ লেখা হয়নি।";
  return `Written on ${batch.generatedOn} by ${batch.source}, ${batch.days.length} days.`;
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
  error: {
    fontSize: fontSize.sm,
    color: colors.destructive,
  },
});
