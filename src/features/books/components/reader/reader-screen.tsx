import { Stack } from "expo-router";
import { useCallback } from "react";

import { ErrorView } from "@/components/shared/error-view";
import { LoadingView } from "@/components/shared/loading-view";
import { useApiQuery } from "@/hooks/use-api-query";
import { getBook } from "../../api";
import { BookReader } from "./book-reader";

type ReaderScreenProps = {
  bookId: string;
  /** From the link; when missing the reader opens where the user stopped. */
  page?: number;
};

export function ReaderScreen({ bookId, page }: ReaderScreenProps) {
  const loadBook = useCallback(() => getBook(bookId), [bookId]);
  const { data: book, error, isLoading, refresh } = useApiQuery(loadBook);

  if (isLoading) return <LoadingView />;
  if (!book) return <ErrorView message={error ?? ""} onRetry={refresh} />;

  return (
    <>
      <Stack.Screen options={{ title: book.title }} />
      <BookReader book={book} initialPage={page ?? book.currentPage} />
    </>
  );
}
