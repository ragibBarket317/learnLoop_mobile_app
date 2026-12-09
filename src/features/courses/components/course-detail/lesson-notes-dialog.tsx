import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { TextAreaField } from "@/components/ui/text-area-field";
import { useAction } from "@/hooks/use-action";
import { saveLessonNotes } from "../../api";
import type { Lesson } from "../../types";

// The server accepts notes up to this length.
const NOTES_MAX_LENGTH = 5000;

type LessonNotesDialogProps = {
  lesson: Lesson;
  open: boolean;
  onClose: () => void;
  onSaved: () => void;
};

export function LessonNotesDialog({ lesson, open, onClose, onSaved }: LessonNotesDialogProps) {
  const [draft, setDraft] = useState(lesson.notes ?? "");
  const { run, isRunning } = useAction(onSaved);

  async function handleSave() {
    const saved = await run(() => saveLessonNotes(lesson.id, draft.trim()), "নোট সেভ হয়ে গেছে 📝");
    if (saved) onClose();
  }

  return (
    <Dialog open={open} onClose={onClose} title="লেসনের নোট ✍️" description={lesson.title}>
      <TextAreaField
        label="Notes"
        value={draft}
        onChangeText={setDraft}
        placeholder="কী শিখলে? দুই-তিন লাইন লিখে রাখো, পরে রিভিশনে কাজে দেবে।"
        maxLength={NOTES_MAX_LENGTH}
        minHeight={160}
        autoFocus
      />
      <Button title="Save notes" loadingTitle="Saving" isLoading={isRunning} onPress={handleSave} />
      <Button title="Cancel" variant="outline" onPress={onClose} />
    </Dialog>
  );
}
