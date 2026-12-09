import { useLocalSearchParams } from "expo-router";

import { BookDetailScreen } from "@/features/books/components/book-detail/book-detail-screen";

export default function BookDetailPage() {
  const { bookId } = useLocalSearchParams<{ bookId: string }>();
  return <BookDetailScreen bookId={bookId} />;
}
