import { apiRequest } from "@/lib/api-client";
import type { Book, CreateBookInput, SaveProgressResult, UpdateBookInput, UploadSignature } from "./types";

export async function getBooks() {
  const data = await apiRequest<{ books: Book[] }>("/api/v1/books");
  return data.books;
}

export async function getBook(bookId: string) {
  const data = await apiRequest<{ book: Book }>(`/api/v1/books/${bookId}`);
  return data.book;
}

export function createBook(input: CreateBookInput) {
  return apiRequest<{ book: Book }>("/api/v1/books", { method: "POST", body: input });
}

/** Adds the next PDF part; its pages come after the book's last page. */
export function addBookFile(bookId: string, input: { publicId: string; originalName: string }) {
  return apiRequest<{ book: Book }>(`/api/v1/books/${bookId}/files`, { method: "POST", body: input });
}

export function updateBook(bookId: string, input: UpdateBookInput) {
  return apiRequest<{ book: Book }>(`/api/v1/books/${bookId}`, { method: "PATCH", body: input });
}

/** Deletes the PDFs on Cloudinary too, unless `keepFiles` is set. */
export function deleteBook(bookId: string, keepFiles = false) {
  const query = keepFiles ? "?keepFiles=true" : "";
  return apiRequest<unknown>(`/api/v1/books/${bookId}${query}`, { method: "DELETE" });
}

export function saveReadingProgress(bookId: string, page: number) {
  return apiRequest<SaveProgressResult>(`/api/v1/books/${bookId}/progress`, { method: "PATCH", body: { page } });
}

export function getUploadSignature() {
  return apiRequest<UploadSignature>("/api/v1/books/upload-signature", { method: "POST" });
}
