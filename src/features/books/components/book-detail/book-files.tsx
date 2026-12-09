import { useState } from "react";
import { Linking, StyleSheet, Text, View } from "react-native";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { IconButton } from "@/components/ui/icon-button";
import { colors, fontSize, spacing } from "@/config/theme";
import { getOriginalPdfUrl } from "../../lib/book-pages";
import { formatBytes } from "../../lib/pdf-files";
import type { Book } from "../../types";
import { AddPartDialog } from "./add-part-dialog";

type BookFilesProps = {
  book: Book;
  onChanged: () => void;
};

/** The PDFs that make up the book, in reading order, and a way to add the next part. */
export function BookFiles({ book, onChanged }: BookFilesProps) {
  const [isAddOpen, setIsAddOpen] = useState(false);

  return (
    <Card>
      <Text style={styles.title}>PDF-এর অংশগুলো</Text>
      <Text style={styles.muted}>এই সিরিয়ালে পড়ো। পরের অংশ রেডি হলে যোগ করে দিও।</Text>

      {book.files.map((file, index) => (
        <View key={file.id} style={styles.row}>
          <Text style={styles.number}>{index + 1}</Text>
          <View style={styles.text}>
            <Text style={styles.name} numberOfLines={1}>
              {file.originalName || `অংশ ${index + 1}`}
            </Text>
            <Text style={styles.muted}>
              পৃষ্ঠা {file.startPage}–{file.startPage + file.pages - 1} · {formatBytes(file.bytes)}
            </Text>
          </View>
          {/* Opening the original PDF needs "PDF delivery" turned on in a free Cloudinary account. */}
          <IconButton
            icon="open-outline"
            label="Open original PDF"
            onPress={() => Linking.openURL(getOriginalPdfUrl(file))}
          />
        </View>
      ))}

      <Button title="Add part" variant="outline" onPress={() => setIsAddOpen(true)} />
      <AddPartDialog book={book} open={isAddOpen} onClose={() => setIsAddOpen(false)} onAdded={onChanged} />
    </Card>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: fontSize.md,
    fontWeight: "700",
    color: colors.foreground,
  },
  muted: {
    fontSize: 12,
    color: colors.mutedForeground,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
  },
  number: {
    width: 20,
    fontSize: 12,
    color: colors.mutedForeground,
  },
  text: {
    flex: 1,
  },
  name: {
    fontSize: fontSize.sm,
    color: colors.foreground,
  },
});
