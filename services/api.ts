import type { Book } from "@/types/book";
import type { Trope } from "@/lib/tropeKeywords";
import { filterBooksByTropes } from "@/lib/matchTropes";

// only used internally in this file to describe Google's raw response, the rest of the app never needs this type, only the Book type
type GoogleBooksAPI = {
  id: string;
  volumeInfo: {
    title: string;
    authors?: string[];
    description?: string;
    averageRating?: number;
    categories?: string[];
    publishedDate?: string;
    pageCount?: number;
    publisher?: string;
    imageLinks?: {
      thumbnail?: string;
    };
  };
};

// Google Books uses several different category names for children's literature. Lorehaven is aimed at adults, so books matching these categories are filtered out.
const childrenCategories = [
  "juvenile fiction",
  "juvenile literature",
  "children's fiction",
  "children's stories",
  "picture books",
  "early readers",
  "bedtime stories",
  "children's books",
];

// descriptions are later used for trope matching. very short descriptions are therefore filtered out.
const minDescriptionWords = 20;

// checks whether any of the book's categories indicate children's literature. an empty array is used as the default because Google Books does not always include a categories field, so an empty array is used as the default.
function isBookForChildren(categories: string[] = []): boolean {
  const lower = categories.map((category) => category.toLowerCase());

  return childrenCategories.some((keyword) =>
    lower.some((category) => category.includes(keyword)),
  );
}

// checks that a description exists and contains enough text, to be useful for the later trope-matching logic.
function hasUsableDescription(description?: string): boolean {
  if (!description) return false;

  const wordCount = description.trim().split(/\s+/).length;

  return wordCount >= minDescriptionWords;
}

// Google Books can return publishedDate in different formats, for example "2021", "2021-03" or "2021-03-15". Lorehaven only needs the year, so the first four characters are converted to a number.
function extractYear(publishedDate?: string): number | undefined {
  if (!publishedDate) return undefined;

  const year = parseInt(publishedDate.slice(0, 4), 10);

  return isNaN(year) ? undefined : year;
}

// converts the nested Google Books response into Lorehaven's own simple Book type. this keeps the API-specific structure inside the service layer, so the rest of the app can work with fields such as book.title and book.coverUrl.
function normalizeBook(raw: GoogleBooksAPI): Book {
  const info = raw.volumeInfo;

  return {
    id: raw.id,
    title: info.title,
    author: info.authors?.[0] ?? "Unknown author",
    description: info.description ?? "",
    coverUrl: info.imageLinks?.thumbnail,
    rating: info.averageRating,
    publishedYear: extractYear(info.publishedDate),
    pageCount: info.pageCount,
    publisher: info.publisher,
    categories: info.categories,
  };
}

// builds the Google Books search query. if the user has entered a search term, it is added to the fantasy subject filter. if no search term is provided, it searches for fantasy books only.
function buildQuery(searchText?: string): string {
  const trimmedText = searchText?.trim();

  if (trimmedText) {
    return `${encodeURIComponent(trimmedText)}+subject:fantasy`;
  }

  return "subject:fantasy";
}

// fetches fantasy books from Google Books in batches of up to 40. books without a useful description or books aimed at children are filtered out.if one batch does not provide enough usable books, the next batch is fetched, with a maximum of three requests to avoid unnecessary API calls.
export async function getFantasyBooks(
  desiredCount = 10,
  searchText?: string,
  selectedTropes?: Trope[],
): Promise<Book[]> {
  const apiKey = process.env.GOOGLE_BOOKS_API_KEY;

  // the API key is stored in .env.local instead of directly in the source code.
  if (!apiKey) {
    throw new Error("Google Books API key is missing");
  }

  const results: Book[] = [];
  let startIndex = 0;

  // builds the query once and reuses it for every batch attempt.
  const query = buildQuery(searchText);

  for (let attempt = 0; attempt < 3; attempt++) {
    const res = await fetch(
      `https://www.googleapis.com/books/v1/volumes?q=${query}&printType=books&maxResults=40&startIndex=${startIndex}&key=${apiKey}`,
    );

    // throws an error if Google Books returns an HTTP error.
    if (!res.ok) {
      throw new Error(`Google Books error: ${res.status}`);
    }

    const data = await res.json();

    // Google may return no items, so an empty array is used as fallback.
    const rawBooks: GoogleBooksAPI[] = data.items ?? [];

    // first filter out books that do not meet Lorehaven's requirements, then convert the remaining Google Books data into Lorehaven's Book type.
    let usableBooks = rawBooks
      .filter((book) => {
        const info = book.volumeInfo;

        return (
          hasUsableDescription(info.description) &&
          !isBookForChildren(info.categories)
        );
      })
      .map(normalizeBook);

    // if tropes are selected, only keep books whose descriptions match all selected tropes.
    if (selectedTropes?.length) {
      usableBooks = filterBooksByTropes(usableBooks, selectedTropes);
    }

    results.push(...usableBooks);

    // stop as soon as enough matching books have been collected.
    if (results.length >= desiredCount) {
      break;
    }

    // move to the next batch of Google Books results.
    startIndex += 40;
  }

  // a batch may contain more books than requested, so only return the desired amount.
  return results.slice(0, desiredCount);
}
