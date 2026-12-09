import { StyleSheet, Text, View } from "react-native";

import { Card } from "@/components/ui/card";
import { colors, fontSize, spacing } from "@/config/theme";
import type { ParsedModule } from "../../lib/parse-outline";

type OutlinePreviewProps = {
  modules: ParsedModule[];
};

/** Shows how the pasted outline was split, so mistakes are caught before saving. */
export function OutlinePreview({ modules }: OutlinePreviewProps) {
  const lessonCount = modules.reduce((total, courseModule) => total + courseModule.lessons.length, 0);

  return (
    <Card>
      <Text style={styles.title}>Preview</Text>
      {modules.length === 0 ? (
        <Text style={styles.muted}>আউটলাইন পেস্ট করলে এখানে মডিউল আর লেসনগুলো দেখা যাবে।</Text>
      ) : (
        <Text style={styles.muted}>
          {modules.length}টা মডিউল, {lessonCount}টা লেসন
        </Text>
      )}

      {modules.map((courseModule, index) => (
        <View key={`${index}-${courseModule.title}`} style={styles.module}>
          <Text style={styles.moduleTitle}>
            {index + 1}. {courseModule.title}
          </Text>
          {courseModule.lessons.map((lesson, lessonIndex) => (
            <Text key={`${lessonIndex}-${lesson}`} style={styles.lesson} numberOfLines={2}>
              • {lesson}
            </Text>
          ))}
        </View>
      ))}
    </Card>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: fontSize.lg,
    fontWeight: "700",
    color: colors.foreground,
  },
  muted: {
    fontSize: fontSize.sm,
    color: colors.mutedForeground,
  },
  module: {
    gap: 2,
    paddingTop: spacing.sm,
  },
  moduleTitle: {
    fontSize: fontSize.md,
    fontWeight: "700",
    color: colors.foreground,
  },
  lesson: {
    paddingLeft: spacing.md,
    fontSize: fontSize.sm,
    color: colors.foreground,
  },
});
