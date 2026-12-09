import { Stack } from "expo-router";
import { useCallback } from "react";

import { ErrorView } from "@/components/shared/error-view";
import { LoadingView } from "@/components/shared/loading-view";
import { ScreenScrollView } from "@/components/shared/screen-scroll-view";
import { useApiQuery } from "@/hooks/use-api-query";
import { getBook } from "../../api";
import { BookFiles } from "./book-files";
import { BookOverview } from "./book-overview";
import { SectionGrid } from "./section-grid";

type BookDetailScreenProps = {
  bookId: string;
};

export function BookDetailScreen({ bookId }: BookDetailScreenProps) {
  const loadBook = useCallback(() => getBook(bookId), [bookId]);
  const { data: book, error, isLoading, isRefreshing, refresh } = useApiQuery(loadBook);

  if (isLoading) return <LoadingView />;
  if (!book) return <ErrorView message={error ?? ""} onRetry={refresh} />;

  return (
    <>
      <Stack.Screen options={{ title: book.title }} />
      <ScreenScrollView isRefreshing={isRefreshing} onRefresh={refresh}>
        <BookOverview book={book} onChanged={refresh} />
        <SectionGrid book={book} />
        <BookFiles book={book} onChanged={refresh} />
      </ScreenScrollView>
    </>
  );
}
