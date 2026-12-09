import { useState } from "react";

import { Button } from "@/components/ui/button";
import { DateField } from "@/components/ui/date-field";
import { Dialog } from "@/components/ui/dialog";
import { useAction } from "@/hooks/use-action";
import { autoScheduleCourse, updateCourse } from "../../api";
import type { Course } from "../../types";

type ScheduleDialogProps = {
  course: Course;
  open: boolean;
  onClose: () => void;
  onSaved: () => void;
};

/** Saves the course's finish date, then lets the server spread module deadlines up to it. */
export function ScheduleDialog({ course, open, onClose, onSaved }: ScheduleDialogProps) {
  const [finishDate, setFinishDate] = useState(course.targetEndDate ?? "");
  const { run, isRunning } = useAction(onSaved);

  async function handleSave() {
    const saved = await run(async () => {
      await updateCourse(course.id, { targetEndDate: finishDate });
      await autoScheduleCourse(course.id);
    }, "মডিউলের ডেডলাইন সেট! এবার রেস শুরু 🏁");

    if (saved) onClose();
  }

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title="মডিউলের ডেডলাইন ঠিক করো ⏰"
      description="কবে শেষ করতে চাও বলো। বাকি থাকা প্রতিটা মডিউল একটা করে ডেডলাইন পাবে, আর বড় মডিউল একটু বেশি দিন পাবে।"
    >
      <DateField label="Finish the course by" value={finishDate} onChange={setFinishDate} canClear={false} />
      <Button
        title="Set deadlines"
        loadingTitle="Planning"
        isLoading={isRunning}
        disabled={!finishDate}
        onPress={handleSave}
      />
      <Button title="Cancel" variant="outline" onPress={onClose} />
    </Dialog>
  );
}
