import { Platform } from "react-native";

import { EmptyState } from "@/components/shared/empty-state";
import { LoadingView } from "@/components/shared/loading-view";
import { ScreenScrollView } from "@/components/shared/screen-scroll-view";
import { useReminderPreview } from "../../hooks/use-reminder-preview";
import { PreviewDayCard } from "./preview-day-card";
import { PreviewSummaryCard } from "./preview-summary-card";

/** Every reminder message the app has written, by day and time, exactly as the notification will show it. */
export function RemindersPreviewScreen() {
  const { preview, reload } = useReminderPreview();

  if (Platform.OS !== "android") {
    return (
      <EmptyState title="শুধু Android এ" description="রিমাইন্ডার ফোনেই লেখা আর রাখা হয়। ফোনের অ্যাপে খুলে দেখো।" />
    );
  }

  if (!preview) return <LoadingView />;

  return (
    <ScreenScrollView onRefresh={reload}>
      <PreviewSummaryCard batch={preview.batch} onRegenerated={reload} />
      {preview.days.map((day) => (
        <PreviewDayCard key={day.date} day={day} />
      ))}
    </ScreenScrollView>
  );
}
