import Constants from "expo-constants";
import * as IntentLauncher from "expo-intent-launcher";
import { Linking } from "react-native";
import notifee, { AndroidNotificationSetting, AuthorizationStatus, type NotificationSettings } from "react-native-notify-kit";

export type ReminderPermissionState = {
  notificationsAllowed: boolean;
  /** Not asked yet, so asking will show the system dialog. */
  notificationsUndecided: boolean;
  exactAlarmsAllowed: boolean;
  fullScreenAllowed: boolean;
};

export async function getReminderPermissionState(): Promise<ReminderPermissionState> {
  return toPermissionState(await notifee.getNotificationSettings());
}

export async function requestNotificationPermission(): Promise<ReminderPermissionState> {
  return toPermissionState(await notifee.requestPermission());
}

function toPermissionState(settings: NotificationSettings): ReminderPermissionState {
  // NOT_SUPPORTED means an older Android that doesn't need this permission.
  const fullScreenSetting = settings.android.fullScreenIntent ?? AndroidNotificationSetting.NOT_SUPPORTED;

  return {
    notificationsAllowed: settings.authorizationStatus === AuthorizationStatus.AUTHORIZED,
    notificationsUndecided: settings.authorizationStatus === AuthorizationStatus.NOT_DETERMINED,
    exactAlarmsAllowed: settings.android.alarm !== AndroidNotificationSetting.DISABLED,
    fullScreenAllowed: fullScreenSetting !== AndroidNotificationSetting.DISABLED,
  };
}

/** Android 14+ lets the user turn full-screen alarms off per app; this opens that switch. */
export async function openFullScreenSettings() {
  try {
    await IntentLauncher.startActivityAsync("android.settings.MANAGE_APP_USE_FULL_SCREEN_INTENT", {
      data: `package:${Constants.expoConfig?.android?.package}`,
    });
  } catch {
    await Linking.openSettings();
  }
}

export function openExactAlarmSettings() {
  return notifee.openAlarmPermissionSettings();
}

export function openReminderNotificationSettings() {
  return notifee.openNotificationSettings();
}
