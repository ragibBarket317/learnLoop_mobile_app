import Ionicons from "@expo/vector-icons/Ionicons";
import { router } from "expo-router";
import type { ComponentProps } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { Card } from "@/components/ui/card";
import { Chip } from "@/components/ui/chip";
import { colors, fontSize, spacing } from "@/config/theme";
import { formatMomentInEnglish } from "@/lib/dates";
import { markNotificationsRead } from "../api";
import { toAppRoute } from "../lib/to-app-route";
import type { AppNotification, NotificationType } from "../types";

type IoniconName = ComponentProps<typeof Ionicons>["name"];

const typeIcons: Record<NotificationType, IoniconName> = {
  reminder: "alarm",
  deadline: "calendar",
  award: "trophy",
  report: "bar-chart",
};

type NotificationItemProps = {
  notification: AppNotification;
};

export function NotificationItem({ notification }: NotificationItemProps) {
  const route = toAppRoute(notification.href);

  function openNotification() {
    // Opening it counts as reading it. A failure here is not worth interrupting the user for.
    if (!notification.read) markNotificationsRead([notification.id]).catch(() => {});
    if (route) router.push(route);
  }

  return (
    <Pressable accessibilityRole="button" accessibilityLabel={notification.title} onPress={openNotification}>
      <Card style={!notification.read && styles.unread}>
        <View style={styles.row}>
          <Ionicons name={typeIcons[notification.type]} size={22} color={colors.primary} />
          <Text style={styles.title}>{notification.title}</Text>
        </View>
        <Text style={styles.body}>{notification.body}</Text>
        <View style={styles.chips}>
          <Chip label={formatMomentInEnglish(notification.createdAt)} />
          {notification.read ? null : <Chip label="New" tone="primary" />}
        </View>
      </Card>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  unread: {
    borderColor: colors.primary,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
  },
  title: {
    flex: 1,
    fontSize: fontSize.md,
    fontWeight: "700",
    color: colors.foreground,
  },
  body: {
    fontSize: fontSize.md,
    color: colors.foreground,
  },
  chips: {
    flexDirection: "row",
    gap: 6,
  },
});
