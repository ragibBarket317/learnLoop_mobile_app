import { StyleSheet, Text, View } from "react-native";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ProgressBar } from "@/components/ui/progress-bar";
import { colors, fontSize, spacing } from "@/config/theme";
import { formatTimeAgo } from "@/lib/dates";
import { getBookProgress, getSectionNumber } from "../../lib/book-pages";
import { openReader } from "../../lib/open-reader";
import type { Book } from "../../types";
import { BookStatusChip } from "../book-status-chip";
import { BookActionsMenu } from "./book-actions-menu";

type BookOverviewProps = {
  book: Book;
  onChanged: () => void;
};

function getReadButtonTitle(book: Book) {
  if (book.status === "finished") return "Read again";
  if (book.furthestPage === 0) return "Start reading";
  return `Continue · page ${book.currentPage}`;
}

export function BookOverview({ book, onChanged }: BookOverviewProps) {
  const progress = getBookProgress(book);
  const isFinished = book.status === "finished";
  const lastRead = book.lastReadAt ? ` · শেষ পড়েছ ${formatTimeAgo(book.lastReadAt)}` : "";

  return (
    <Card style={styles.card}>
      <View style={styles.topRow}>
        <BookStatusChip status={book.status} />
        <BookActionsMenu book={book} onChanged={onChanged} />
      </View>
      <Text style={styles.title} accessibilityRole="header">
        {book.title}
      </Text>
      {book.author ? <Text style={styles.muted}>লেখক: {book.author}</Text> : null}
      <Text style={styles.muted}>
        {progress.pagesRead}/{book.totalPages} পৃষ্ঠা · {progress.sectionsDone}/{progress.sectionsTotal} সেকশন
        {lastRead}
      </Text>

      <View style={styles.progressRow}>
        <Text style={styles.muted}>
          {isFinished ? "শেষ! 🎉" : `এখন সেকশন ${getSectionNumber(book, book.currentPage)}-এ`}
        </Text>
        <Text style={styles.percent}>{progress.percent}%</Text>
      </View>
      <ProgressBar percent={progress.percent} color={isFinished ? colors.success : colors.primary} />

      <Button title={getReadButtonTitle(book)} onPress={() => openReader(book.id)} />
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: spacing.sm,
  },
  topRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  title: {
    fontSize: fontSize.xl,
    fontWeight: "800",
    color: colors.foreground,
  },
  muted: {
    fontSize: fontSize.sm,
    color: colors.mutedForeground,
  },
  progressRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: spacing.sm,
  },
  percent: {
    fontSize: fontSize.sm,
    fontWeight: "700",
    color: colors.foreground,
  },
});
