import type { Book } from "@/types/book";
import type { Subgenre } from "@/lib/subgenres";

import {
  browseHardcoverGenre,
  isUsableBook,
  searchHardcover,
  type HardcoverBook,
} from "@/services/hardcover-search";

// converts Hardcover's result into Lorehaven's own Book type, so the rest of the app can use the same field names everywhere.
export function normalizeBook(raw: HardcoverBook): Book {
  return {
    id: raw.id,
    title: raw.title,
    author: raw.author_names?.[0] ?? "Unknown author",
    description: raw.description ?? "",
    coverUrl: raw.image?.url,
    rating: raw.rating,
    publishedYear: raw.release_year,
    pageCount: raw.pages,
    categories: raw.genres,
  };
}

// searches Hardcover using the title or author entered by the user. only books that pass the basic filters are returned to the app.
export async function searchBooks(searchText: string): Promise<Book[]> {
  const rawBooks = await searchHardcover(searchText.trim());

  return rawBooks.filter(isUsableBook).map(normalizeBook);
}

// gets popular books from the selected Hardcover genre and removes books that do not pass Lorehaven's basic filters.
export async function searchBySubgenre(subgenre: Subgenre): Promise<Book[]> {
  const rawBooks = await browseHardcoverGenre(subgenre.hardcoverGenre);

  return rawBooks.filter(isUsableBook).map(normalizeBook);
}
