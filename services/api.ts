import type { Book } from "@/types/book";
import type { Subgenre } from "@/lib/subgenres";

import {
  hasCover,
  hasUsableDescription,
  isBookForChildren,
  matchesSubgenre,
  searchHardcover,
  type HardcoverBook,
} from "@/services/hardcover-search";

// converts Hardcover's search result into Lorehaven's own Book type, so the rest of the app can use the same field names everywhere.
function normalizeBook(raw: HardcoverBook): Book {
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

// contains the basic filters that all search results must pass. a usable book needs a description, a cover and must not be for children.
function isUsableBook(book: HardcoverBook): boolean {
  return (
    hasUsableDescription(book.description) &&
    hasCover(book.image) &&
    !isBookForChildren(book.genres)
  );
}

// searches Hardcover using the title or author entered by the user. only books that pass the basic filters are returned to the app.
export async function searchBooks(searchText: string): Promise<Book[]> {
  const rawBooks = await searchHardcover(searchText.trim());

  return rawBooks.filter(isUsableBook).map(normalizeBook);
}

// searches Hardcover using every search term belonging to the selected subgenre. two pages are fetched for each term to create a larger pool before filtering.
export async function searchBySubgenre(subgenre: Subgenre): Promise<Book[]> {
  const pagesPerTerm = 2;

  // randomly chooses a starting page between 1 and 4. this gives more variation while keeping the search within the earlier result pages.
  const startPage = Math.floor(Math.random() * 4) + 1;

  // creates one request for every search term and page.
  // depending on startPage, two pages between 1 and 5 are fetched.
  const searches = subgenre.searchTerms.flatMap((term) =>
    Array.from({ length: pagesPerTerm }, (_, index) =>
      searchHardcover(term, startPage + index),
    ),
  );

  // runs all searches in parallel and keeps successful requests even if one individual Hardcover request fails.
  const results = await Promise.allSettled(searches);

  const successfulResults: HardcoverBook[][] = [];

  results.forEach((result) => {
    if (result.status === "fulfilled") {
      successfulResults.push(result.value);
    }
  });

  // if every request failed, the whole subgenre search is treated as failed.
  if (successfulResults.length === 0) {
    throw new Error("All Hardcover subgenre searches failed");
  }

  // combines all successful result arrays into one larger array.
  const rawBooks = successfulResults.flat();

  // removes duplicate books using the Hardcover book id.
  const uniqueBooks = Array.from(
    new Map(rawBooks.map((book) => [book.id, book])).values(),
  );

  // keeps usable books that also match at least one keyword belonging to the selected subgenre.
  const filteredBooks = uniqueBooks
    .filter(
      (book) => isUsableBook(book) && matchesSubgenre(book, subgenre.keywords),
    )
    .map(normalizeBook);

  // changes the order of the final result before it is shown.
  return filteredBooks.sort(() => Math.random() - 0.5);
}
