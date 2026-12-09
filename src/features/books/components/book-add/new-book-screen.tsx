import { router } from "expo-router";
import { useState } from "react";
import { StyleSheet } from "react-native";

import { ScreenScrollView } from "@/components/shared/screen-scroll-view";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { TextField } from "@/components/ui/text-field";
import { spacing } from "@/config/theme";
import { useAuth } from "@/features/auth/hooks/use-auth";
import { useToast } from "@/hooks/use-toast";
import { createBook } from "../../api";
import { usePdfUpload } from "../../hooks/use-pdf-upload";
import { titleFromFileName } from "../../lib/pdf-files";
import type { PickedPdf } from "../../types";
import { PdfPicker } from "../pdf-picker";
import { ConnectCloudinaryNotice } from "./connect-cloudinary-notice";

const DEFAULT_PAGES_PER_SECTION = 10;

export function NewBookScreen() {
  const { user } = useAuth();
  const toast = useToast();
  const [pdf, setPdf] = useState<PickedPdf | null>(null);
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [pagesPerSection, setPagesPerSection] = useState(String(DEFAULT_PAGES_PER_SECTION));
  const [isSaving, setIsSaving] = useState(false);
  const { upload, progress } = usePdfUpload();

  if (!user?.cloudinary?.connected) {
    return (
      <ScreenScrollView>
        <ConnectCloudinaryNotice />
      </ScreenScrollView>
    );
  }

  function handlePdf(picked: PickedPdf) {
    setPdf(picked);
    if (!title) setTitle(titleFromFileName(picked.name));
  }

  async function handleSave() {
    if (!pdf || !title.trim() || isSaving) return;
    setIsSaving(true);

    try {
      const uploaded = await upload(pdf);
      const { book } = await createBook({
        title: title.trim(),
        author: author.trim(),
        pagesPerSection: Number(pagesPerSection) || DEFAULT_PAGES_PER_SECTION,
        ...uploaded,
      });

      const sectionCount = Math.ceil(book.totalPages / book.pagesPerSection);
      toast.success("বই যোগ হলো! 📚", `${book.totalPages} পৃষ্ঠা, ${sectionCount}টা সেকশনে ভাগ করা।`);
      router.replace({ pathname: "/books/[bookId]", params: { bookId: book.id } });
    } catch (error) {
      toast.error(error);
      setIsSaving(false);
    }
  }

  const savingTitle = progress !== null ? `Uploading ${progress}%` : "Saving";

  return (
    <ScreenScrollView>
      <Card style={styles.card}>
        <PdfPicker pdf={pdf} onChange={handlePdf} progress={progress} disabled={isSaving} />
        <TextField label="Title" value={title} onChangeText={setTitle} />
        <TextField label="Author (optional)" value={author} onChangeText={setAuthor} />
        <TextField
          label="Pages per section"
          value={pagesPerSection}
          onChangeText={setPagesPerSection}
          keyboardType="number-pad"
        />
      </Card>
      <Button
        title="Upload and add"
        loadingTitle={savingTitle}
        isLoading={isSaving}
        disabled={!pdf || !title.trim()}
        onPress={handleSave}
      />
    </ScreenScrollView>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: spacing.md,
  },
});
