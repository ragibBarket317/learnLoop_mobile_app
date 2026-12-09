import { useState } from "react";
import { StyleSheet, View } from "react-native";

import { Button } from "@/components/ui/button";
import { TextField } from "@/components/ui/text-field";
import { spacing } from "@/config/theme";
import { useAction } from "@/hooks/use-action";
import { addMilestone } from "../../api";

type AddMilestoneInputProps = {
  planId: string;
  onChanged: () => void;
};

export function AddMilestoneInput({ planId, onChanged }: AddMilestoneInputProps) {
  const [title, setTitle] = useState("");
  const { run, isRunning } = useAction(onChanged);

  async function handleAdd() {
    if (!title.trim()) return;
    const added = await run(
      () => addMilestone(planId, { title: title.trim(), gate: "", targetDate: "", tasks: [] }),
      "নতুন মাইলস্টোন যোগ হলো 🚩",
    );
    if (added) setTitle("");
  }

  return (
    <View style={styles.wrapper}>
      <TextField label="New milestone" value={title} onChangeText={setTitle} placeholder="Phase 3: চাকরির আবেদন" />
      <Button
        title="Add milestone"
        variant="outline"
        loadingTitle="Adding"
        isLoading={isRunning}
        disabled={!title.trim()}
        onPress={handleAdd}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: spacing.sm,
  },
});
