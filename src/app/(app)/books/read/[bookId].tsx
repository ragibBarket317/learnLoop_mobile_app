import { useLocalSearchParams } from "expo-router";

import { ReaderScreen } from "@/features/books/components/reader/reader-screen";

export default function ReadBookPage() {
  const { bookId, page } = useLocalSearchParams<{ bookId: string; page?: string }>();
  const pageNumber = page ? Number(page) : undefined;
  return <ReaderScreen bookId={bookId} page={Number.isFinite(pageNumber) ? pageNumber : undefined} />;
}
