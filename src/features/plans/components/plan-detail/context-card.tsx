import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Dialog } from "@/components/ui/dialog";
import { IconButton } from "@/components/ui/icon-button";
import { TextAreaField } from "@/components/ui/text-area-field";
import { colors, fontSize } from "@/config/theme";
import { useAction } from "@/hooks/use-action";
import { updatePlan } from "../../api";
import { PLAN_LIMITS } from "../../plan-limits";
import type { Plan } from "../../types";

type ContextCardProps = {
  plan: Plan;
  onChanged: () => void;
};

/** The background a fresh chat with Claude reads first. */
export function ContextCard({ plan, onChanged }: ContextCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(plan.context);
  const { run, isRunning } = useAction(onChanged);

  function openEditor() {
    setDraft(plan.context);
    setIsEditing(true);
  }

  async function handleSave() {
    const saved = await run(() => updatePlan(plan.id, { context: draft.trim() }), "প্রেক্ষাপট সেভ হলো 📝");
    if (saved) setIsEditing(false);
  }

  return (
    <Card>
      <View style={styles.header}>
        <View style={styles.headerText}>
          <Text style={styles.title}>প্রেক্ষাপট</Text>
          <Text style={styles.muted}>তোমার এখনকার অবস্থা। নতুন চ্যাট আগে এটাই পড়ে।</Text>
        </View>
        <IconButton icon="create-outline" label="Edit context" onPress={openEditor} />
      </View>
      <Text style={styles.context}>
        {plan.context ||
          "এখনো কিছু লেখা নেই। তোমার চাকরি, স্কিল আর সীমাবদ্ধতা লিখে রাখো, যাতে Claude-কে বারবার জিজ্ঞেস করতে না হয়।"}
      </Text>

      <Dialog
        open={isEditing}
        onClose={() => setIsEditing(false)}
        title="প্ল্যানের প্রেক্ষাপট"
        description="এটা আপডেট রাখো। কিছু বদলালে (নতুন চাকরি, নতুন ঝামেলা) এখানে লিখে দাও, অথবা Claude-কে বলো লিখে দিতে।"
      >
        <TextAreaField
          label="Context"
          value={draft}
          onChangeText={setDraft}
          maxLength={PLAN_LIMITS.contextLength}
          minHeight={220}
        />
        <Button title="Save context" loadingTitle="Saving" isLoading={isRunning} onPress={handleSave} />
        <Button title="Cancel" variant="outline" onPress={() => setIsEditing(false)} />
      </Dialog>
    </Card>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
  },
  headerText: {
    flex: 1,
  },
  title: {
    fontSize: fontSize.md,
    fontWeight: "700",
    color: colors.foreground,
  },
  muted: {
    fontSize: 12,
    color: colors.mutedForeground,
  },
  context: {
    fontSize: fontSize.sm,
    color: colors.mutedForeground,
  },
});
