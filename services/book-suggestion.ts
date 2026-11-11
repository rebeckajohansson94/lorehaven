import { subgenres } from "@/lib/subgenres";

import {
  browseHardcoverGenre,
  isUsableBook,
} from "@/services/hardcover-search";
import { normalizeBook } from "@/services/api";
import type { Book } from "@/types/book";

// returns one random popular fantasy book from one of Lorehaven's subgenres, converted to Lorehaven's Book type.
export async function getBookSuggestion(): Promise<Book | null> {
  // chooses one random subgenre.
  const randomSubgenre =
    subgenres[Math.floor(Math.random() * subgenres.length)];

  // gets popular books from the selected Hardcover genre.
  const books = await browseHardcoverGenre(randomSubgenre.hardcoverGenre);

  // keeps only books with the basic data needed in Lorehaven.
  const usableBooks = books.filter(isUsableBook);

  if (usableBooks.length === 0) {
    return null;
  }

  // chooses one random book from the remaining popular books.
  const randomBook =
    usableBooks[Math.floor(Math.random() * usableBooks.length)];

  // converts the book to Lorehaven's Book type before it is sent to the frontend.
  return normalizeBook(randomBook);
}
