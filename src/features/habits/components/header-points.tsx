import { StyleSheet, Text, View } from "react-native";

import { colors, fontSize, spacing } from "@/config/theme";
import { useAuth } from "@/features/auth/hooks/use-auth";
import { getLevelInfo } from "../lib/level";

/** Streak, level and XP in the top bar, like the web app's header. */
export function HeaderPoints() {
  const { user } = useAuth();
  if (!user) return null;

  const { level } = getLevelInfo(user.xp);

  return (
    <View
      style={styles.row}
      accessible
      accessibilityLabel={`${user.streak.current} day streak, level ${level}, ${user.xp} XP`}
    >
      <Text style={styles.text}>🔥 {user.streak.current}</Text>
      <Text style={styles.text}>⭐ Lv {level}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
  },
  text: {
    fontSize: fontSize.sm,
    fontWeight: "700",
    color: colors.foreground,
  },
});
