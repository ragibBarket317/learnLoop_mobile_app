import * as DocumentPicker from "expo-document-picker";
import { useState } from "react";

import { useToast } from "@/hooks/use-toast";
import { confirm } from "@/lib/confirm";
import { FREE_PLAN_LIMIT_BYTES, type PickedFile, uploadToCloudinary } from "@/lib/cloudinary-upload";
import { addLessonFile, deleteLessonFile } from "../api";
import { isAllowedLessonUpload, LESSON_FILE_TYPES } from "../lib/lesson-files";
import type { LessonFile } from "../types";

export type LessonUploadState = { current: number; total: number; percent: number };

/** Picks files, uploads them to the user's Cloudinary and keeps them with one lesson. */
export function useLessonFiles(lessonId: string, onChanged: () => void) {
  const toast = useToast();
  const [upload, setUpload] = useState<LessonUploadState | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  async function uploadOne(file: PickedFile) {
    if (!isAllowedLessonUpload(file.name, file.mimeType)) {
      toast.error(`"${file.name}" চলবে না। শুধু PDF বা ছবি (JPG, PNG, WEBP, GIF) দাও।`);
      return;
    }
    if (file.size !== undefined && file.size > FREE_PLAN_LIMIT_BYTES) {
      toast.error(`"${file.name}" 10 MB-র বেশি মোটা, Cloudinary-র ফ্রি প্ল্যান নেবে না। ছোট করে দাও।`);
      return;
    }

    const uploaded = await uploadToCloudinary(file, (percent) =>
      setUpload((state) => (state ? { ...state, percent } : state)),
    );
    await addLessonFile(lessonId, uploaded);
    toast.success(`"${file.name}" রেখে দিলাম, রিভিশনের সময় পাবে 📎`);
  }

  async function pickAndUpload() {
    const result = await DocumentPicker.getDocumentAsync({
      type: LESSON_FILE_TYPES,
      multiple: true,
      copyToCacheDirectory: true,
    });
    if (result.canceled) return;

    const files: PickedFile[] = result.assets.map((asset) => ({
      uri: asset.uri,
      name: asset.name,
      size: asset.size,
      mimeType: asset.mimeType,
      webFile: asset.file,
    }));

    try {
      for (const [index, file] of files.entries()) {
        setUpload({ current: index + 1, total: files.length, percent: 0 });
        await uploadOne(file);
      }
    } catch (error) {
      toast.error(error);
    } finally {
      setUpload(null);
      onChanged();
    }
  }

  async function removeFile(file: LessonFile) {
    const agreed = await confirm({
      title: "ফাইলটা মুছবে?",
      message: `"${file.originalName}" লেসন আর Cloudinary দুই জায়গা থেকেই চলে যাবে।`,
      confirmText: "Delete",
    });
    if (!agreed) return;

    setDeletingId(file.id);
    try {
      await deleteLessonFile(lessonId, file.id);
      toast.success("ফাইলটা মুছে দিলাম 🗑️");
      onChanged();
    } catch (error) {
      toast.error(error);
    } finally {
      setDeletingId(null);
    }
  }

  return { upload, deletingId, pickAndUpload, removeFile };
}
