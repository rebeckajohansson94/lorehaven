// handles book searches and search-specific filtering for Hardcover. the actual api request is handled by hardcover-client.

import { fetchFromHardcover } from "@/services/hardcover-client";

// describes a book returned from Hardcover's search. these field names come directly from Hardcover's search response.
export type HardcoverBook = {
  id: string;
  title: string;
  author_names?: string[];
  description?: string;
  rating?: number;
  release_year?: number;
  pages?: number;
  genres?: string[];
  image?: {
    url?: string;
  };
};

// describes the nested structure returned by Hardcover's search query.
type HardcoverSearchData = {
  search?: {
    results?: {
      hits?: {
        document: HardcoverBook;
      }[];
    };
  };
};

// genre words used to identify books that should be removed because Lorehaven is not intended for children's books.
const childrenGenres = [
  "juvenile fiction",
  "children's stories",
  "children",
  "picture book",
  "middle grade",
];

// checks if any of the book's genres indicate that it is a children's book.
export function isBookForChildren(genres: string[] = []): boolean {
  const lowerGenres = genres.map((genre) => genre.toLowerCase().trim());

  return childrenGenres.some((keyword) =>
    lowerGenres.some((genre) => genre.includes(keyword)),
  );
}

// checks that Hardcover returned a description with actual content.
export function hasUsableDescription(description?: string): boolean {
  return Boolean(description?.trim());
}

// checks that the book has a cover image.
export function hasCover(image?: { url?: string }): boolean {
  return Boolean(image?.url);
}

// checks that a book has the basic data needed before it is used in Lorehaven.
export function isUsableBook(book: HardcoverBook): boolean {
  return (
    hasUsableDescription(book.description) &&
    hasCover(book.image) &&
    !isBookForChildren(book.genres)
  );
}

// checks the book's description and genres for at least one keyword belonging to the selected Lorehaven subgenre.
export function matchesSubgenre(
  book: HardcoverBook,
  keywords: string[],
): boolean {
  const searchableText = [book.description, ...(book.genres ?? [])]
    .join(" ")
    .toLowerCase();

  return keywords.some((keyword) =>
    searchableText.includes(keyword.toLowerCase()),
  );
}

// searches Hardcover for one search term and one result page. the search text is converted to a safe string before being added to the query.
export async function searchHardcover(
  searchTerm: string,
  page = 1,
): Promise<HardcoverBook[]> {
  const safeSearchTerm = JSON.stringify(searchTerm);

  // asks Hardcover for up to 50 search results from the requested page.
  const query = `
    {
      search(
        query: ${safeSearchTerm},
        query_type: "book",
        per_page: 50,
        page: ${page}
      ) {
        results
      }
    }
  `;

  const data = await fetchFromHardcover<HardcoverSearchData>(query);

  // Hardcover stores each matching book inside a search hit. this extracts the actual books and returns them as a simple array.
  const searchHits = data.data?.search?.results?.hits ?? [];
  const books = searchHits.map((searchHit) => searchHit.document);

  return books;
}
