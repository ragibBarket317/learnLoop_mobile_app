import { loadMessageBatch } from "./message-batch-storage";
import { refreshReminders } from "./refresh-reminders";

export type RegenerateResult = {
  usedGroq: boolean;
  /** Why Groq failed, in English (shown as-is so the user can fix the key or model). */
  error?: string;
};

/** Writes a fresh week of messages and reschedules. Tells whether Groq wrote them or the built-in list stepped in. */
export async function regenerateMessages(): Promise<RegenerateResult> {
  await refreshReminders({ regenerate: true });

  const batch = await loadMessageBatch();
  if (!batch) return { usedGroq: false, error: "No messages were written" };

  return { usedGroq: batch.source === "groq", error: batch.error };
}
