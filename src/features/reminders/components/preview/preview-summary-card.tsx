import { useState } from "react";
import { StyleSheet, Text } from "react-native";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Chip } from "@/components/ui/chip";
import { colors, fontSize } from "@/config/theme";
import { useToast } from "@/hooks/use-toast";
import { formatDateInEnglish } from "@/lib/dates";
import { refreshReminders } from "../../lib/refresh-reminders";
import type { MessageBatch } from "../../types";

type PreviewSummaryCardProps = {
  batch: MessageBatch | null;
  onRegenerated: () => void;
};

/** Who wrote the messages (Groq or the built-in list) and a button to write a fresh week. */
export function PreviewSummaryCard({ batch, onRegenerated }: PreviewSummaryCardProps) {
  const toast = useToast();
  const [isWriting, setIsWriting] = useState(false);

  async function writeNewMessages() {
    setIsWriting(true);
    try {
      await refreshReminders({ regenerate: true });
      toast.success("নতুন ৭ দিনের মেসেজ রেডি ✨");
    } catch (error) {
      toast.error(error);
    } finally {
      setIsWriting(false);
      onRegenerated();
    }
  }

  return (
    <Card style={styles.card}>
      {batch ? (
        <>
          <Chip label={batch.source === "groq" ? "Written by Groq AI" : "Built-in messages"} tone="primary" />
          <Text style={styles.help}>
            {formatDateInEnglish(batch.generatedOn)} এ লেখা। ধূসর গুলো হয় চলে গেছে, নয়তো Settings এ বন্ধ করা।
          </Text>
        </>
      ) : (
        <Text style={styles.help}>এখনো কোনো মেসেজ লেখা হয়নি। নিচের বাটনে চাপো, ৭ দিনের মেসেজ চলে আসবে।</Text>
      )}
      {batch?.source === "fallback" ? (
        <Text style={styles.help}>Groq কাজ করেনি, তাই আগে থেকে লেখা মেসেজ যাচ্ছে। Settings এ Groq key টা দেখে নাও।</Text>
      ) : null}
      <Button title="Write new messages" loadingTitle="Writing" isLoading={isWriting} onPress={writeNewMessages} />
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: 12,
  },
  help: {
    fontSize: fontSize.sm,
    color: colors.mutedForeground,
  },
});
