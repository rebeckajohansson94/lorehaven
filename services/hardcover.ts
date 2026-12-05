// everything Lorehaven gets from Hardcover: search, genres, one book, similar books and a random suggestion. the only file that sends queries to Hardcover.

import { fetchFromHardcover } from "@/lib/hardcover-client";
import { subgenres } from "@/lib/subgenres";
import type { Book } from "@/types/book";

// a book from Hardcover's search engine. the data is flat, for example the authors are a list of names.
type SearchResultBook = {
  id: string;
  title: string;
  author_names?: string[];
  description?: string;
  rating?: number;
  release_year?: number;
  pages?: number;
  genres?: string[];
  image?: { url?: string };
};

// a book from Hardcover's database. the data is nested, since the author and genres live in their own tables.
type DatabaseBook = {
  id: string;
  title: string;
  description?: string;
  rating?: number;
  release_year?: number;
  pages?: number;
  cached_tags?: { Genre?: { tag: string }[] };
  contributions?: { author?: { name?: string } }[];
  image?: { url?: string };
};

// kept in one place, so every database query asks for the same fields.
const databaseBookFields = `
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
`;

// turns a search result into Lorehaven's own Book type.
function searchResultToBook(raw: SearchResultBook): Book {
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

// turns a database book into Lorehaven's own Book type, picking the author and genres out of their nested lists.
function databaseBookToBook(raw: DatabaseBook): Book {
  return {
    id: raw.id,
    title: raw.title,
    author: raw.contributions?.[0]?.author?.name ?? "Unknown author",
    description: raw.description ?? "",
    coverUrl: raw.image?.url,
    rating: raw.rating,
    publishedYear: raw.release_year,
    pageCount: raw.pages,
    categories: raw.cached_tags?.Genre?.map((genre) => genre.tag),
  };
}

// Lorehaven is not meant for children's books, so books with these genres are removed.
const childrenGenres = [
  "juvenile fiction",
  "children's stories",
  "children",
  "picture book",
  "middle grade",
];

// keeps only books with a description and a cover that are not children's books.
function isUsableBook(book: Book): boolean {
  const genres = (book.categories ?? []).map((genre) => genre.toLowerCase());

  const isForChildren = childrenGenres.some((word) =>
    genres.some((genre) => genre.includes(word)),
  );

  return (
    Boolean(book.description.trim()) && Boolean(book.coverUrl) && !isForChildren
  );
}

// searches Hardcover by title or author.
export async function searchBooks(searchText: string): Promise<Book[]> {
  // JSON.stringify adds quotes and escapes special characters, so the search text cannot break the query.
  const query = `
    {
      search(query: ${JSON.stringify(searchText.trim())}, query_type: "book", per_page: 50) {
        results
      }
    }
  `;

  const data = await fetchFromHardcover<{
    search?: { results?: { hits?: { document: SearchResultBook }[] } };
  }>(query);

  const hits = data.data?.search?.results?.hits ?? [];

  return hits
    .map((hit) => searchResultToBook(hit.document))
    .filter(isUsableBook);
}

// gets the most-read books in one Hardcover genre, for example "Romantasy".
export async function getGenreBooks(genre: string): Promise<Book[]> {
  const query = `
    {
      books(
        limit: 50
        where: { cached_tags: { _contains: { Genre: [{ tag: ${JSON.stringify(genre)} }] } } }
        order_by: { users_read_count: desc }
      ) {
        ${databaseBookFields}
      }
    }
  `;

  const data = await fetchFromHardcover<{ books?: DatabaseBook[] }>(query);

  return (data.data?.books ?? []).map(databaseBookToBook).filter(isUsableBook);
}

// gets one book by its id, or null if it does not exist.
export async function getBookById(id: string): Promise<Book | null> {
  const bookId = Number(id);

  // an id that is not a number can never be a book, so it is treated like a book that does not exist. this also keeps it out of the query.
  if (!Number.isInteger(bookId)) {
    return null;
  }

  const query = `
    {
      books(where: { id: { _eq: ${bookId} } }) {
        ${databaseBookFields}
      }
    }
  `;

  const data = await fetchFromHardcover<{ books?: DatabaseBook[] }>(query);

  // Hardcover returns a list even for one id, so the first book is used.
  const rawBook = data.data?.books?.[0];

  return rawBook ? databaseBookToBook(rawBook) : null;
}

// gets five random books that share a genre with the given book.
export async function getSimilarBooks(book: Book): Promise<Book[]> {
  const genres = book.categories ?? [];

  // prefers one of Lorehaven's subgenres, otherwise the book's first genre.
  const genre =
    subgenres.find((subgenre) => genres.includes(subgenre.name))?.name ??
    genres[0];

  if (!genre) {
    return [];
  }

  const genreBooks = await getGenreBooks(genre);

  // removes the book itself, shuffles the rest and keeps five.
  return genreBooks
    .filter((genreBook) => genreBook.id !== book.id)
    .sort(() => Math.random() - 0.5)
    .slice(0, 5);
}

// picks a random popular book from a random Lorehaven subgenre, or null if none was found.
export async function getBookSuggestion(): Promise<Book | null> {
  const subgenre = subgenres[Math.floor(Math.random() * subgenres.length)];
  const books = await getGenreBooks(subgenre.name);

  if (books.length === 0) {
    return null;
  }

  return books[Math.floor(Math.random() * books.length)];
}
