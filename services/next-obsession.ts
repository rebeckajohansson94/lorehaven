import { subgenres } from "@/lib/subgenres";

import {
  isUsableBook,
  searchHardcover,
  type HardcoverBook,
} from "@/services/hardcover-search";

// returns one random usable fantasy book from one of Lorehaven's subgenres.
export async function getNextObsession(): Promise<HardcoverBook | null> {
  // chooses one random subgenre.
  const randomSubgenre =
    subgenres[Math.floor(Math.random() * subgenres.length)];

  // chooses one random search term from the selected subgenre.
  const randomSearchTerm =
    randomSubgenre.searchTerms[
      Math.floor(Math.random() * randomSubgenre.searchTerms.length)
    ];

  // searches Hardcover using the selected search term.
  const books = await searchHardcover(randomSearchTerm);

  // keeps only books with the basic data needed in Lorehaven.
  const usableBooks = books.filter(isUsableBook);

  if (usableBooks.length === 0) {
    return null;
  }

  // chooses one random book from the remaining results.
  const randomBook =
    usableBooks[Math.floor(Math.random() * usableBooks.length)];

  return randomBook;
}
