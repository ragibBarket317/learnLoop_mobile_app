import { StyleSheet, Text } from "react-native";

import { Card } from "@/components/ui/card";
import { colors, fontSize } from "@/config/theme";

type EmptyStateProps = {
  title: string;
  /** Tell the user what to do next. */
  description: string;
};

export function EmptyState({ title, description }: EmptyStateProps) {
  return (
    <Card style={styles.card}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.description}>{description}</Text>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    alignItems: "center",
  },
  title: {
    fontSize: fontSize.lg,
    fontWeight: "700",
    color: colors.foreground,
    textAlign: "center",
  },
  description: {
    fontSize: fontSize.md,
    color: colors.mutedForeground,
    textAlign: "center",
  },
});
