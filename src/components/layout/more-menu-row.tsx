import Ionicons from "@expo/vector-icons/Ionicons";
import { router } from "expo-router";
import { Pressable, StyleSheet, Text } from "react-native";

import type { MoreMenuItem } from "@/config/navigation";
import { colors, fontSize, spacing } from "@/config/theme";

type MoreMenuRowProps = {
  item: MoreMenuItem;
};

export function MoreMenuRow({ item }: MoreMenuRowProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={item.title}
      onPress={() => router.push(item.href)}
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}
    >
      <Ionicons name={item.icon} size={22} color={colors.primary} />
      <Text style={styles.title}>{item.title}</Text>
      <Ionicons name="chevron-forward" size={20} color={colors.mutedForeground} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    minHeight: 52,
  },
  pressed: {
    opacity: 0.6,
  },
  title: {
    flex: 1,
    fontSize: fontSize.md,
    fontWeight: "600",
    color: colors.foreground,
  },
});
