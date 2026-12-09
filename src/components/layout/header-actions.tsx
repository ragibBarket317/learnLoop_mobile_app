import { StyleSheet, View } from "react-native";

import { spacing } from "@/config/theme";
import { HeaderPoints } from "@/features/habits/components/header-points";
import { NotificationBell } from "@/features/notifications/components/notification-bell";

/** The right side of every tab's top bar. */
export function HeaderActions() {
  return (
    <View style={styles.row}>
      <HeaderPoints />
      <NotificationBell />
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs,
    paddingRight: spacing.sm,
  },
});
