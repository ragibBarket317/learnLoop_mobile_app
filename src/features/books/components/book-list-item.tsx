import { router } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { Card } from "@/components/ui/card";
import { ProgressBar } from "@/components/ui/progress-bar";
import { colors, fontSize } from "@/config/theme";
import { getBookProgress } from "../lib/book-pages";
import type { Book } from "../types";
import { BookStatusChip } from "./book-status-chip";

type BookListItemProps = {
  book: Book;
};

export function BookListItem({ book }: BookListItemProps) {
  const progress = getBookProgress(book);

  function openBook() {
    router.push({ pathname: "/books/[bookId]", params: { bookId: book.id } });
  }

  return (
    <Pressable accessibilityRole="button" accessibilityLabel={`Open ${book.title}`} onPress={openBook}>
      <Card>
      <View style={styles.titleRow}>
        <Text style={styles.title} numberOfLines={2}>
          {book.title}
        </Text>
        <BookStatusChip status={book.status} />
      </View>
      {book.author ? <Text style={styles.muted}>{book.author}</Text> : null}
      <ProgressBar percent={progress.percent} />
      <Text style={styles.muted}>
        {progress.pagesRead}/{book.totalPages} পৃষ্ঠা পড়া · পরের বার পৃষ্ঠা {book.currentPage} থেকে
      </Text>
      </Card>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  titleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: 8,
  },
  title: {
    flex: 1,
    fontSize: fontSize.lg,
    fontWeight: "700",
    color: colors.foreground,
  },
  muted: {
    fontSize: fontSize.sm,
    color: colors.mutedForeground,
  },
});
