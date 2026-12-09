import { useState } from "react";
import { StyleSheet, Text } from "react-native";

import { Button } from "@/components/ui/button";
import { ChoiceChips } from "@/components/ui/choice-chips";
import { colors, fontSize } from "@/config/theme";
import { DAILY_GOAL_OPTIONS } from "../constants";
import { useSaveProfile } from "../hooks/use-save-profile";

const goalChoices = DAILY_GOAL_OPTIONS.map((goal) => ({ value: String(goal), label: String(goal) }));

type DailyGoalFormProps = {
  dailyGoal: number;
};

export function DailyGoalForm({ dailyGoal }: DailyGoalFormProps) {
  const [goal, setGoal] = useState(dailyGoal);
  const { saveProfile, isSaving } = useSaveProfile();

  return (
    <>
      <ChoiceChips
        label="Lessons per day"
        choices={goalChoices}
        value={String(goal)}
        onChange={(value) => setGoal(Number(value))}
      />
      <Text style={styles.help}>যেদিন টার্গেট পূরণ হবে, স্ট্রিক বাড়বে। ছোট দিয়ে শুরু করো, পরে বাড়ানো যাবে।</Text>
      <Button
        title="Save goal"
        loadingTitle="Saving"
        isLoading={isSaving}
        disabled={goal === dailyGoal}
        onPress={() =>
          saveProfile({ dailyGoal: goal }, `দৈনিক টার্গেট এখন ${goal}টা লেসন। চলো দেখি পারো কিনা 😏`)
        }
      />
    </>
  );
}

const styles = StyleSheet.create({
  help: {
    fontSize: fontSize.sm,
    color: colors.mutedForeground,
  },
});
