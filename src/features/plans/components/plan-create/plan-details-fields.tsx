import { StyleSheet } from "react-native";

import { Card } from "@/components/ui/card";
import { DateField } from "@/components/ui/date-field";
import { TextAreaField } from "@/components/ui/text-area-field";
import { TextField } from "@/components/ui/text-field";
import { spacing } from "@/config/theme";

export type PlanDetails = {
  title: string;
  goal: string;
  context: string;
  startDate: string;
  targetDate: string;
  weeklyHours: string;
};

export const emptyPlanDetails: PlanDetails = {
  title: "",
  goal: "",
  context: "",
  startDate: "",
  targetDate: "",
  weeklyHours: "",
};

type PlanDetailsFieldsProps = {
  value: PlanDetails;
  onChange: (value: PlanDetails) => void;
};

export function PlanDetailsFields({ value, onChange }: PlanDetailsFieldsProps) {
  function updateField(field: keyof PlanDetails, fieldValue: string) {
    onChange({ ...value, [field]: fieldValue });
  }

  return (
    <Card style={styles.card}>
      <TextField
        label="Plan title"
        value={value.title}
        onChangeText={(text) => updateField("title", text)}
        placeholder="AI ইঞ্জিনিয়ার হওয়ার রোডম্যাপ"
      />
      <TextField
        label="Goal"
        value={value.goal}
        onChangeText={(text) => updateField("goal", text)}
        placeholder="জুলাই ২০২৭-এর মধ্যে Full-stack AI Engineer-এর চাকরি"
      />
      <DateField label="Start date" value={value.startDate} onChange={(date) => updateField("startDate", date)} />
      <DateField label="Target date" value={value.targetDate} onChange={(date) => updateField("targetDate", date)} />
      <TextField
        label="Hours per week"
        value={value.weeklyHours}
        onChangeText={(text) => updateField("weeklyHours", text)}
        keyboardType="number-pad"
        placeholder="14"
      />
      <TextAreaField
        label="Context"
        value={value.context}
        onChangeText={(text) => updateField("context", text)}
        placeholder="তোমার অবস্থা আর কেন এই প্ল্যান: এখনকার চাকরি, স্কিল, সীমাবদ্ধতা। Claude-এর নতুন চ্যাট আগে এটাই পড়বে।"
      />
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: spacing.md,
  },
});
