import Ionicons from "@expo/vector-icons/Ionicons";
import { router } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { colors, radius } from "@/config/theme";
import { useApiQuery } from "@/hooks/use-api-query";
import { getUnreadCount } from "../api";

/** A bell in the top bar with the number of unread notifications. Opens the notifications screen. */
export function NotificationBell() {
  const { data: unreadCount } = useApiQuery(getUnreadCount);
  const count = unreadCount ?? 0;
  const label = count > 0 ? `Notifications, ${count} unread` : "Notifications";

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={() => router.push("/notifications")}
      style={styles.button}
    >
      <Ionicons name="notifications-outline" size={22} color={colors.foreground} />
      {count > 0 ? (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{count > 9 ? "9+" : count}</Text>
        </View>
      ) : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    width: 44,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
  },
  badge: {
    position: "absolute",
    top: 6,
    right: 4,
    minWidth: 18,
    height: 18,
    paddingHorizontal: 4,
    borderRadius: radius.full,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.destructive,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: "700",
    color: colors.primaryForeground,
  },
});
