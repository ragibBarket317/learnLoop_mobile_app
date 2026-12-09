import { router } from "expo-router";

/** Opens the reader at `page`, or at the page the user stopped at when no page is given. */
export function openReader(bookId: string, page?: number) {
  const params = page === undefined ? { bookId } : { bookId, page: String(page) };
  router.push({ pathname: "/books/read/[bookId]", params });
}
