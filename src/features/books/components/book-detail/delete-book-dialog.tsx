import { router } from "expo-router";
import { useState } from "react";
import { StyleSheet, Text } from "react-native";

import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { colors, fontSize, radius, spacing } from "@/config/theme";
import { useToast } from "@/hooks/use-toast";
import { getErrorMessage } from "@/lib/api-client";
import { deleteBook } from "../../api";
import type { Book } from "../../types";

type DeleteBookDialogProps = {
  book: Book;
  open: boolean;
  onClose: () => void;
};

export function DeleteBookDialog({ book, open, onClose }: DeleteBookDialogProps) {
  const toast = useToast();
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  async function handleDelete(keepFiles: boolean) {
    setIsDeleting(true);
    setDeleteError(null);

    try {
      await deleteBook(book.id, keepFiles);
      toast.success(keepFiles ? "বই মুছে গেছে। PDF টা Cloudinary-তে রয়ে গেল।" : "বই আর PDF দুটোই মুছে গেছে 🗑️");
      onClose();
      router.back();
    } catch (error) {
      // Nothing was deleted. Show why, and offer to delete the book here only.
      setDeleteError(getErrorMessage(error));
      setIsDeleting(false);
    }
  }

  function handleClose() {
    setDeleteError(null);
    onClose();
  }

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      title={`${book.title} মুছে ফেলবে? 😱`}
      description="তোমার পড়ার হিসাব আর Cloudinary-র PDF দুটোই মুছে যাবে। একবার মুছলে আর ফেরত আসবে না।"
    >
      {deleteError ? <Text style={styles.error}>কিছুই মোছা হয়নি। {deleteError}</Text> : null}
      <Button
        title={deleteError ? "Try again" : "Yes, delete"}
        variant="destructive"
        loadingTitle="Deleting"
        isLoading={isDeleting}
        onPress={() => handleDelete(false)}
      />
      {deleteError ? (
        <Button title="Delete here only" variant="outline" disabled={isDeleting} onPress={() => handleDelete(true)} />
      ) : null}
      <Button title="Cancel" variant="outline" onPress={handleClose} />
    </Dialog>
  );
}

const styles = StyleSheet.create({
  error: {
    padding: spacing.md,
    borderRadius: radius.sm,
    backgroundColor: colors.destructiveSoft,
    color: colors.destructive,
    fontSize: fontSize.sm,
  },
});
