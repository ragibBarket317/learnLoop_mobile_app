import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";

import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { ProgressBar } from "@/components/ui/progress-bar";
import { colors, fontSize, radius, spacing } from "@/config/theme";
import { useLessonFiles } from "../../hooks/use-lesson-files";
import { MAX_FILES_PER_LESSON } from "../../lib/lesson-files";
import type { Lesson, LessonFile } from "../../types";
import { LessonFileItem } from "./lesson-file-item";
import { LessonFileViewer } from "./lesson-file-viewer";

type LessonFilesDialogProps = {
  lesson: Lesson;
  open: boolean;
  onClose: () => void;
  onChanged: () => void;
};

export function LessonFilesDialog({ lesson, open, onClose, onChanged }: LessonFilesDialogProps) {
  const [viewingFile, setViewingFile] = useState<LessonFile | null>(null);
  const { upload, deletingId, pickAndUpload, removeFile } = useLessonFiles(lesson.id, onChanged);
  const files = lesson.files ?? [];

  return (
    <Dialog open={open} onClose={onClose} title="লেসনের ফাইল 📎" description={lesson.title}>
      {viewingFile ? (
        <LessonFileViewer file={viewingFile} onBack={() => setViewingFile(null)} />
      ) : (
        <>
          {files.length > 0 ? (
            files.map((file) => (
              <LessonFileItem
                key={file.id}
                file={file}
                isDeleting={deletingId === file.id}
                onOpen={() => setViewingFile(file)}
                onDelete={() => removeFile(file)}
              />
            ))
          ) : (
            <Text style={styles.empty}>
              এখনো কিছু রাখোনি। স্লাইড, হ্যান্ডআউট বা খাতার ছবি আপলোড করো, পরে রিভিশনে এক ট্যাপেই পাবে।
            </Text>
          )}

          {upload ? (
            <View style={styles.progress}>
              <ProgressBar percent={upload.percent} />
              <Text style={styles.muted}>
                {upload.total > 1 ? `${upload.current}/${upload.total} · ` : ""}
                {upload.percent}%
              </Text>
            </View>
          ) : null}

          <Button
            title="Upload files"
            loadingTitle="Uploading"
            isLoading={upload !== null}
            disabled={files.length >= MAX_FILES_PER_LESSON}
            onPress={pickAndUpload}
          />
          <Text style={styles.muted}>PDF বা ছবি, প্রতিটা 10 MB পর্যন্ত। ফাইল যায় তোমার নিজের Cloudinary অ্যাকাউন্টে।</Text>
          <Button title="Close" variant="outline" onPress={onClose} />
        </>
      )}
    </Dialog>
  );
}

const styles = StyleSheet.create({
  empty: {
    padding: spacing.lg,
    borderWidth: 1,
    borderStyle: "dashed",
    borderColor: colors.border,
    borderRadius: radius.md,
    fontSize: fontSize.sm,
    color: colors.mutedForeground,
    textAlign: "center",
  },
  progress: {
    gap: spacing.xs,
  },
  muted: {
    fontSize: fontSize.sm,
    color: colors.mutedForeground,
  },
});
