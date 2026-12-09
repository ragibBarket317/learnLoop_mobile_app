import { router } from "expo-router";

import { EmptyState } from "@/components/shared/empty-state";
import { ErrorView } from "@/components/shared/error-view";
import { LoadingView } from "@/components/shared/loading-view";
import { ScreenScrollView } from "@/components/shared/screen-scroll-view";
import { Button } from "@/components/ui/button";
import { useApiQuery } from "@/hooks/use-api-query";
import { getBooks } from "../api";
import { BookListItem } from "./book-list-item";

export function BookListScreen() {
  const { data: books, error, isLoading, isRefreshing, refresh } = useApiQuery(getBooks);

  if (isLoading) return <LoadingView />;
  if (!books) return <ErrorView message={error ?? ""} onRetry={refresh} />;

  return (
    <ScreenScrollView isRefreshing={isRefreshing} onRefresh={refresh}>
      <Button title="Add book" onPress={() => router.push("/books/new")} />
      {books.length === 0 ? (
        <EmptyState
          title="তাক এখনো খালি 📖"
          description="উপরের Add book চেপে একটা PDF আপলোড করো। আমরা সেটাকে ছোট ছোট সেকশনে ভাগ করে দেব।"
        />
      ) : null}

      {books.map((book) => (
        <BookListItem key={book.id} book={book} />
      ))}
    </ScreenScrollView>
  );
}
