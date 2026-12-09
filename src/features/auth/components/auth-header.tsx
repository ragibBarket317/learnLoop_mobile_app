import { StyleSheet, Text, View } from "react-native";

import { colors, fontSize, spacing } from "@/config/theme";

type AuthHeaderProps = {
  title: string;
  subtitle: string;
};

export function AuthHeader({ title, subtitle }: AuthHeaderProps) {
  return (
    <View style={styles.wrapper}>
      <Text style={styles.brand}>LearnLoop</Text>
      <Text style={styles.title} accessibilityRole="header">
        {title}
      </Text>
      <Text style={styles.subtitle}>{subtitle}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: spacing.xs,
    marginBottom: spacing.sm,
  },
  brand: {
    fontSize: fontSize.md,
    fontWeight: "800",
    color: colors.primary,
  },
  title: {
    fontSize: fontSize.xxl,
    fontWeight: "800",
    color: colors.foreground,
  },
  subtitle: {
    fontSize: fontSize.md,
    color: colors.mutedForeground,
  },
});
