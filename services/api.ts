import type { Book } from "@/types/book";
import type { Subgenre } from "@/lib/subgenres";

import {
  hasCover,
  hasUsableDescription,
  isBookForChildren,
  matchesSubgenre,
  searchHardcover,
  type HardcoverBook,
} from "@/services/hardcover";

// converts Hardcover's book structure into Lorehaven's own Book type, so the rest of the app can work with the same field names.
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

// searches Hardcover using the title or author entered by the user. books without a description or cover, and children's books, are removed.
export async function searchBooks(searchText: string): Promise<Book[]> {
  const rawBooks = await searchHardcover(searchText.trim());

  return rawBooks
    .filter(
      (book) =>
        hasUsableDescription(book.description) &&
        hasCover(book.image) &&
        !isBookForChildren(book.genres),
    )
    .map(normalizeBook);
}

// searches Hardcover using all search terms belonging to the selected subgenre. two pages are fetched per term to create a larger pool before filtering.
export async function searchBySubgenre(subgenre: Subgenre): Promise<Book[]> {
  const pagesPerTerm = 2;

  // creates one request for every combination of search term and page. for example, 3 search terms × 2 pages creates 6 Hardcover requests.
  const searches = subgenre.searchTerms.flatMap((term) =>
    Array.from({ length: pagesPerTerm }, (_, index) =>
      searchHardcover(term, index + 1),
    ),
  );

  // runs the requests in parallel. allSettled lets the search continue even if one individual Hardcover request fails.
  const results = await Promise.allSettled(searches);

  // removes failed requests and keeps the book arrays from successful ones.
  const successfulResults = results
    .filter(
      (result): result is PromiseFulfilledResult<HardcoverBook[]> =>
        result.status === "fulfilled",
    )
    .map((result) => result.value);

  // if every Hardcover request failed, an error is sent back instead of treating the result as a successful search with no books.
  if (successfulResults.length === 0) {
    throw new Error("All Hardcover subgenre searches failed");
  }

  // combines the successful responses into one large array.
  const rawBooks = successfulResults.flat();

  // removes duplicates by using the Hardcover book id as a unique key.
  const uniqueBooks = Array.from(
    new Map(rawBooks.map((book) => [book.id, book])).values(),
  );

  // removes unusable books and keeps only books whose genres or description match the keywords for the selected subgenre.
  const filteredBooks = uniqueBooks
    .filter(
      (book) =>
        hasUsableDescription(book.description) &&
        hasCover(book.image) &&
        !isBookForChildren(book.genres) &&
        matchesSubgenre(book, subgenre.keywords),
    )
    .map(normalizeBook);

  // shuffles the final result so the books are not always shown in exactly the same order the first time a subgenre is fetched.
  return filteredBooks.sort(() => Math.random() - 0.5);
}
