import { apiRequest } from "@/lib/api-client";
import type { AppNotification } from "./types";

export async function getNotifications() {
  const data = await apiRequest<{ notifications: AppNotification[] }>("/api/v1/notifications");
  return data.notifications;
}

/** An empty body marks every notification as read. */
export function markAllNotificationsRead() {
  return apiRequest<{ ok: true }>("/api/v1/notifications/read", { method: "POST", body: {} });
}

export function markNotificationsRead(ids: string[]) {
  return apiRequest<{ ok: true }>("/api/v1/notifications/read", { method: "POST", body: { ids } });
}

export async function getUnreadCount() {
  const notifications = await getNotifications();
  return notifications.filter((notification) => !notification.read).length;
}
