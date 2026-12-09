import { useState } from "react";
import { StyleSheet, Text } from "react-native";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { TextAreaField } from "@/components/ui/text-area-field";
import { colors, fontSize } from "@/config/theme";
import { useAction } from "@/hooks/use-action";
import { addModule } from "../../api";
import { parseOutline } from "../../lib/parse-outline";

type AddModulesFormProps = {
  courseId: string;
  onChanged: () => void;
};

/** Add one module by name, or paste several modules with their lessons, like when adding a course. */
export function AddModulesForm({ courseId, onChanged }: AddModulesFormProps) {
  const [draft, setDraft] = useState("");
  const { run, isRunning } = useAction(onChanged);

  // Lines with no structure become one module each here, since this box adds modules.
  const parsed = parseOutline(draft, { plainLinesAre: "modules" });
  const lessonCount = parsed.reduce((total, courseModule) => total + courseModule.lessons.length, 0);

  async function handleAdd() {
    const message = parsed.length === 1 ? "মডিউল যোগ হলো ✨" : `${parsed.length}টা মডিউল যোগ হলো ✨`;
    const added = await run(async () => {
      for (const courseModule of parsed) {
        await addModule(courseId, courseModule);
      }
    }, message);

    if (added) setDraft("");
  }

  return (
    <Card>
      <Text style={styles.title}>মডিউল যোগ করো</Text>
      <Text style={styles.muted}>
        মডিউলের নাম লেখো, অথবা কোর্স যোগ করার সময় যেভাবে দিয়েছিলে সেভাবে লেসনসহ কয়েকটা মডিউল একসাথে পেস্ট করো।
      </Text>
      <TextAreaField
        label="New modules"
        value={draft}
        onChangeText={setDraft}
        placeholder={"# Module 5: Indexes\n- B-tree index\n- Hash index"}
        autoCapitalize="none"
      />
      {parsed.length > 0 ? (
        <Text style={styles.muted}>
          {parsed.length}টা মডিউল, {lessonCount}টা লেসন
        </Text>
      ) : null}
      <Button title="Add" loadingTitle="Adding" isLoading={isRunning} disabled={parsed.length === 0} onPress={handleAdd} />
    </Card>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: fontSize.md,
    fontWeight: "700",
    color: colors.foreground,
  },
  muted: {
    fontSize: fontSize.sm,
    color: colors.mutedForeground,
  },
});
