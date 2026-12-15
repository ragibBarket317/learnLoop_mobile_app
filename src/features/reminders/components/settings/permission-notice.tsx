import { StyleSheet, Text, View } from "react-native";

import { Button } from "@/components/ui/button";
import { colors, fontSize, radius, spacing } from "@/config/theme";
import { useReminderPermissions } from "../../hooks/use-reminder-permissions";
import {
  openExactAlarmSettings,
  openFullScreenSettings,
  openReminderNotificationSettings,
  requestNotificationPermission,
} from "../../lib/reminder-permissions";

/** Shows only what is missing: notification permission, exact alarms or full-screen alarms (Android 14+). */
export function PermissionNotice() {
  const { permissions, setPermissions } = useReminderPermissions();
  if (!permissions) return null;

  async function allowNotifications() {
    if (permissions?.notificationsUndecided) {
      setPermissions(await requestNotificationPermission());
    } else {
      await openReminderNotificationSettings();
    }
  }

  return (
    <>
      {!permissions.notificationsAllowed ? (
        <View style={styles.box}>
          <Text style={styles.text}>নোটিফিকেশন বন্ধ আছে, তাই কোনো রিমাইন্ডার আসবে না 🙈</Text>
          <Button title="Allow notifications" onPress={allowNotifications} />
        </View>
      ) : null}
      {!permissions.fullScreenAllowed ? (
        <View style={styles.box}>
          <Text style={styles.text}>সকালের অ্যালার্ম ফুল-স্ক্রিনে দেখাতে অনুমতি লাগবে। চালু করে ফিরে আসো।</Text>
          <Button title="Allow full screen" variant="outline" onPress={openFullScreenSettings} />
        </View>
      ) : null}
      {!permissions.exactAlarmsAllowed ? (
        <View style={styles.box}>
          <Text style={styles.text}>&quot;Alarms &amp; reminders&quot; বন্ধ থাকলে রিমাইন্ডার কয়েক মিনিট দেরিতে আসতে পারে।</Text>
          <Button title="Allow exact alarms" variant="outline" onPress={openExactAlarmSettings} />
        </View>
      ) : null}
    </>
  );
}

const styles = StyleSheet.create({
  box: {
    gap: spacing.sm,
    padding: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.warningSoft,
  },
  text: {
    fontSize: fontSize.sm,
    color: colors.foreground,
  },
});
