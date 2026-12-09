import { useAction } from "@/hooks/use-action";
import { updateCourse } from "../api";
import type { CourseStatus } from "../types";

// Same messages as the web app's use-course-status.ts.
const successMessages: Record<CourseStatus, string> = {
  draft: "খসড়ায় পাঠিয়ে দিলাম 📝",
  active: "কোর্স শুরু! চলো ফাটিয়ে দিই 🚀",
  paused: "কোর্স বিরতিতে। বেশিদিন না কিন্তু 😴",
  completed: "কোর্স শেষ! তুমি তো জিনিয়াস 🎓",
};

/** Changes a course's status (start, pause, move to drafts), shows a toast and reloads. */
export function useCourseStatus(courseId: string, onChanged: () => void) {
  const { run, isRunning } = useAction(onChanged);

  function changeStatus(status: CourseStatus, message = successMessages[status]) {
    return run(() => updateCourse(courseId, { status }), message);
  }

  return { changeStatus, isChanging: isRunning };
}
