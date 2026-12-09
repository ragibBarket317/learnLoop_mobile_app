import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { addBookFile } from "../../api";
import { usePdfUpload } from "../../hooks/use-pdf-upload";
import type { Book, PickedPdf } from "../../types";
import { PdfPicker } from "../pdf-picker";

type AddPartDialogProps = {
  book: Book;
  open: boolean;
  onClose: () => void;
  onAdded: () => void;
};

export function AddPartDialog({ book, open, onClose, onAdded }: AddPartDialogProps) {
  const toast = useToast();
  const [pdf, setPdf] = useState<PickedPdf | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const { upload, progress } = usePdfUpload();

  async function handleAdd() {
    if (!pdf) return;
    setIsSaving(true);

    try {
      const uploaded = await upload(pdf);
      const result = await addBookFile(book.id, uploaded);
      const addedPages = result.book.totalPages - book.totalPages;
      toast.success(`${addedPages} পৃষ্ঠা যোগ হলো 📄`, `${result.book.title}-এ এখন ${result.book.totalPages} পৃষ্ঠা।`);
      setPdf(null);
      onClose();
      onAdded();
    } catch (error) {
      toast.error(error);
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <Dialog
      open={open}
      onClose={() => !isSaving && onClose()}
      title="পরের অংশ যোগ করো"
      description={`এর পৃষ্ঠাগুলো ${book.totalPages} নম্বর পৃষ্ঠার পর থেকে বসবে।`}
    >
      <PdfPicker pdf={pdf} onChange={setPdf} progress={progress} disabled={isSaving} />
      <Button title="Add part" loadingTitle="Uploading" isLoading={isSaving} disabled={!pdf} onPress={handleAdd} />
      <Button title="Cancel" variant="outline" disabled={isSaving} onPress={onClose} />
    </Dialog>
  );
}
