import { router } from "expo-router";
import { useState } from "react";

import { ActionMenu, type ActionMenuItem } from "@/components/ui/action-menu";
import { useAction } from "@/hooks/use-action";
import { confirm } from "@/lib/confirm";
import { deleteCourse } from "../../api";
import { useCourseStatus } from "../../hooks/use-course-status";
import type { Course } from "../../types";
import { ScheduleDialog } from "./schedule-dialog";

type CourseActionsMenuProps = {
  course: Course;
  onChanged: () => void;
};

export function CourseActionsMenu({ course, onChanged }: CourseActionsMenuProps) {
  const [isScheduling, setIsScheduling] = useState(false);
  const { changeStatus } = useCourseStatus(course.id, onChanged);
  const { run } = useAction(() => router.back());

  const isDraft = course.status === "draft";
  const isPaused = course.status === "paused";
  const isInProgress = course.status === "active" || isPaused;

  async function handleDelete() {
    const agreed = await confirm({
      title: `${course.title} মুছে ফেলবে? 😱`,
      message: "সব মডিউল, লেসন আর নোট মুছে যাবে। একবার মুছলে আর ফেরত আসবে না।",
      confirmText: "Yes, delete",
    });
    if (agreed) run(() => deleteCourse(course.id), "কোর্স মুছে গেছে। বিদায়, বন্ধু 👋");
  }

  const items: ActionMenuItem[] = [
    { label: "Set module deadlines", icon: "calendar-outline", onPress: () => setIsScheduling(true) },
  ];
  if (isDraft) {
    items.push({ label: "Start course", icon: "play-outline", onPress: () => changeStatus("active") });
  }
  if (isPaused) {
    items.push({ label: "Resume", icon: "play-outline", onPress: () => changeStatus("active", "আবার শুরু! ছুটি শেষ 💪") });
  }
  if (course.status === "active") {
    items.push({ label: "Pause", icon: "pause-outline", onPress: () => changeStatus("paused") });
  }
  if (isInProgress) {
    items.push({ label: "Move to drafts", icon: "document-outline", onPress: () => changeStatus("draft") });
  }
  items.push({ label: "Delete course", icon: "trash-outline", destructive: true, onPress: handleDelete });

  return (
    <>
      <ActionMenu label="Course options" items={items} />
      <ScheduleDialog
        course={course}
        open={isScheduling}
        onClose={() => setIsScheduling(false)}
        onSaved={onChanged}
      />
    </>
  );
}
