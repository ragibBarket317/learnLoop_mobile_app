import { router } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

import { Button } from "@/components/ui/button";
import { SectionTitle } from "@/components/ui/section-title";
import { colors, fontSize } from "@/config/theme";
import { BookListItem } from "@/features/books/components/book-list-item";
import type { Book } from "@/features/books/types";

const MAX_BOOKS = 4;

type ReadingBooksProps = {
  books: Book[];
  pagesReadToday: number;
};

function getPagesTodayText(pages: number) {
  if (pages === 0) return "আজ এখনো এক পৃষ্ঠাও পড়া হয়নি 👀";
  return `আজ ${pages} পৃষ্ঠা পড়া শেষ 📖`;
}

export function ReadingBooks({ books, pagesReadToday }: ReadingBooksProps) {
  return (
    <View style={styles.wrapper}>
      <SectionTitle title="এখন পড়ছি" />
      <Text style={styles.muted}>{getPagesTodayText(pagesReadToday)}</Text>

      {books.length === 0 ? (
        <>
          <Text style={styles.muted}>কোনো বই চলছে না। একটা PDF যোগ করো আর ছোট ছোট সেকশনে পড়ো।</Text>
          <Button title="Add book" variant="outline" onPress={() => router.push("/books/new")} />
        </>
      ) : null}

      {books.slice(0, MAX_BOOKS).map((book) => (
        <BookListItem key={book.id} book={book} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: 12,
  },
  muted: {
    fontSize: fontSize.sm,
    color: colors.mutedForeground,
  },
});
