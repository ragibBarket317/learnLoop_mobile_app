import { StyleSheet } from "react-native";

import { Card } from "@/components/ui/card";
import { DateField } from "@/components/ui/date-field";
import { TextField } from "@/components/ui/text-field";
import { spacing } from "@/config/theme";

export type CourseDetails = {
  title: string;
  sourceUrl: string;
  startDate: string;
  targetEndDate: string;
};

export const emptyCourseDetails: CourseDetails = {
  title: "",
  sourceUrl: "",
  startDate: "",
  targetEndDate: "",
};

type CourseDetailsFieldsProps = {
  value: CourseDetails;
  onChange: (value: CourseDetails) => void;
};

export function CourseDetailsFields({ value, onChange }: CourseDetailsFieldsProps) {
  function updateField(field: keyof CourseDetails, fieldValue: string) {
    onChange({ ...value, [field]: fieldValue });
  }

  return (
    <Card style={styles.card}>
      <TextField
        label="Course title"
        value={value.title}
        onChangeText={(text) => updateField("title", text)}
        placeholder="ডাটাবেস ইঞ্জিনিয়ারিং"
      />
      <TextField
        label="Course link (optional)"
        value={value.sourceUrl}
        onChangeText={(text) => updateField("sourceUrl", text)}
        placeholder="https://"
        keyboardType="url"
        autoCapitalize="none"
      />
      <DateField label="Start date" value={value.startDate} onChange={(date) => updateField("startDate", date)} />
      <DateField
        label="Target end date (optional)"
        value={value.targetEndDate}
        onChange={(date) => updateField("targetEndDate", date)}
      />
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: spacing.md,
  },
});
