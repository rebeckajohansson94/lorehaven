// handles fetching one specific book and similar books from Hardcover. the actual api requests are handled by hardcover-client.

import { fetchFromHardcover } from "@/services/hardcover-client";
import {
  browseHardcoverGenre,
  isUsableBook,
} from "@/services/hardcover-search";
import { normalizeBook } from "@/services/api";
import { subgenres } from "@/lib/subgenres";
import type { Book } from "@/types/book";

// describes a single book returned from Hardcover's books query. this response has a different shape than the search response.
export type HardcoverBookDetail = {
  id: string;
  title: string;
  description?: string;
  rating?: number;
  release_year?: number;
  pages?: number;
  cached_tags?: {
    Genre?: {
      tag: string;
    }[];
  };
  contributions?: {
    author?: {
      name?: string;
    };
  }[];
  image?: {
    url?: string;
  };
};

// describes the part of Hardcover's response that contains books.
type HardcoverBookData = {
  books?: HardcoverBookDetail[];
};

// fetches one specific book from Hardcover using its id.
export async function getBookById(
  id: string,
): Promise<HardcoverBookDetail | null> {
  const bookId = Number(id);

  // makes sure the id is a valid number before adding it to the GraphQL query.
  if (!Number.isInteger(bookId)) {
    throw new Error("Invalid book id");
  }

  const query = `
    {
      books(where: { id: { _eq: ${bookId} } }) {
        id
        title
        description
        rating
        release_year
        pages
        cached_tags
        contributions {
          author {
            name
          }
        }
        image {
          url
        }
      }
    }
  `;

  const data = await fetchFromHardcover<HardcoverBookData>(query);

  // Hardcover returns an array even when searching by one specific id, so the first matching book is returned.
  const book = data.data?.books?.[0] ?? null;

  return book;
}

// gets a small selection of books that share a genre with the current book.
export async function getSimilarBooks(
  book: HardcoverBookDetail,
): Promise<Book[]> {
  // gets the genre names from the current book.
  const genres = book.cached_tags?.Genre?.map((genre) => genre.tag) ?? [];

  // looks for one of Lorehaven's genres among the book's Hardcover genres. if none match, the first genre returned by Hardcover is used instead.
  const selectedGenre =
    subgenres.find((subgenre) => genres.includes(subgenre.hardcoverGenre))
      ?.hardcoverGenre ?? genres[0];

  // returns an empty list if Hardcover did not provide any genre.
  if (!selectedGenre) {
    return [];
  }

  // gets up to 50 popular books from the selected genre.
  const rawBooks = await browseHardcoverGenre(selectedGenre);

  // removes the current book and books that do not pass Lorehaven's basic filters.
  const otherBooks = rawBooks.filter(
    (similarBook) => similarBook.id !== book.id && isUsableBook(similarBook),
  );

  // shuffles the remaining books so the recommendations can vary.
  const shuffledBooks = [...otherBooks].sort(() => Math.random() - 0.5);

  // selects four books and converts them to Lorehaven's Book type.
  return shuffledBooks.slice(0, 4).map(normalizeBook);
}
