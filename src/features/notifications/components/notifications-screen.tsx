
import { EmptyState } from "@/components/shared/empty-state";
import { ErrorView } from "@/components/shared/error-view";
import { LoadingView } from "@/components/shared/loading-view";
import { ScreenScrollView } from "@/components/shared/screen-scroll-view";
import { Button } from "@/components/ui/button";
import { useAction } from "@/hooks/use-action";
import { useApiQuery } from "@/hooks/use-api-query";
import { getNotifications, markAllNotificationsRead } from "../api";
import { NotificationItem } from "./notification-item";

export function NotificationsScreen() {
  const { data: notifications, error, isLoading, isRefreshing, refresh } = useApiQuery(getNotifications);
  const { run, isRunning: isMarking } = useAction(refresh);

  function handleMarkAllRead() {
    run(markAllNotificationsRead, "সব পড়া হয়ে গেছে ✅");
  }

  if (isLoading) return <LoadingView />;
  if (!notifications) return <ErrorView message={error ?? ""} onRetry={refresh} />;

  const hasUnread = notifications.some((notification) => !notification.read);

  return (
    <ScreenScrollView isRefreshing={isRefreshing} onRefresh={refresh}>
      {hasUnread ? (
        <Button
          title="Mark all as read"
          variant="outline"
          loadingTitle="Saving"
          isLoading={isMarking}
          onPress={handleMarkAllRead}
        />
      ) : null}

      {notifications.length === 0 ? (
        <EmptyState
          title="সব চুপচাপ 🔕"
          description="রিমাইন্ডার, ডেডলাইন আর নতুন ট্রফির খবর এখানে আসবে। আজকের লেসনটা সেরে ফেলো!"
        />
      ) : null}

      {notifications.map((notification) => (
        <NotificationItem key={notification.id} notification={notification} />
      ))}
    </ScreenScrollView>
  );
}
