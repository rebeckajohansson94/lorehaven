import { subgenres } from "@/lib/subgenres";

import {
  browseHardcoverGenre,
  isUsableBook,
  type HardcoverBook,
} from "@/services/hardcover-search";

// returns one random popular fantasy book from one of Lorehaven's subgenres.
export async function getNextObsession(): Promise<HardcoverBook | null> {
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

  return randomBook;
}
