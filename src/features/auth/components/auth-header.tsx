import { Image, StyleSheet, Text, View } from "react-native";

import { colors, fontSize, radius, spacing } from "@/config/theme";

const appIcon = require("../../../../assets/icon.png");

type AuthHeaderProps = {
  title: string;
  subtitle: string;
};

export function AuthHeader({ title, subtitle }: AuthHeaderProps) {
  return (
    <View style={styles.wrapper}>
      <View style={styles.brandRow}>
        <Image source={appIcon} style={styles.logo} accessibilityIgnoresInvertColors />
        <Text style={styles.brand}>LearnLoop</Text>
      </View>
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
  brandRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  logo: {
    width: 48,
    height: 48,
    borderRadius: radius.md,
  },
  brand: {
    fontSize: fontSize.lg,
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
