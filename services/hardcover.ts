// handles everything Lorehaven gets from Hardcover: searching, browsing a genre, one specific book, similar books and a random suggestion. this is the only file that sends queries to Hardcover.

import { fetchFromHardcover } from "@/lib/hardcover-client";
import { subgenres } from "@/lib/subgenres";
import type { Book } from "@/types/book";

// a book from Hardcover's search engine, used when searching by title or author. the data is flat, for example the authors are a simple list of names.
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

// a book from Hardcover's database, used for genres and single books. the data is nested, since the author and genres live in their own tables.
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

// the book fields asked for in every database query, kept in one place so all queries ask for the same data.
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

// turns a book from the database into Lorehaven's own Book type. the author and genres are picked out of their nested lists.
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

// genre words that show that a book is for children. Lorehaven is not meant for children's books, so these are removed.
const childrenGenres = [
  "juvenile fiction",
  "children's stories",
  "children",
  "picture book",
  "middle grade",
];

// checks that a book has a description and a cover, and is not a children's book.
function isUsableBook(book: Book): boolean {
  const genres = (book.categories ?? []).map((genre) => genre.toLowerCase());

  const isForChildren = childrenGenres.some((word) =>
    genres.some((genre) => genre.includes(word)),
  );

  return (
    Boolean(book.description.trim()) && Boolean(book.coverUrl) && !isForChildren
  );
}

// searches Hardcover's search engine by title or author.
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

// gets one specific book by its id, or null if it does not exist.
export async function getBookById(id: string): Promise<Book | null> {
  const bookId = Number(id);

  // makes sure the id is a number before it is put into the query.
  if (!Number.isInteger(bookId)) {
    throw new Error("Invalid book id");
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

// gets four random books that share a genre with the given book.
export async function getSimilarBooks(book: Book): Promise<Book[]> {
  const genres = book.categories ?? [];

  // prefers one of Lorehaven's subgenres. if the book has none of them, its first genre is used instead.
  const genre =
    subgenres.find((subgenre) => genres.includes(subgenre.name))?.name ??
    genres[0];

  if (!genre) {
    return [];
  }

  const genreBooks = await getGenreBooks(genre);

  // removes the book itself, shuffles the rest and keeps four.
  return genreBooks
    .filter((genreBook) => genreBook.id !== book.id)
    .sort(() => Math.random() - 0.5)
    .slice(0, 4);
}

// picks one random popular book from a random Lorehaven subgenre, or null if none was found.
export async function getBookSuggestion(): Promise<Book | null> {
  const subgenre = subgenres[Math.floor(Math.random() * subgenres.length)];
  const books = await getGenreBooks(subgenre.name);

  if (books.length === 0) {
    return null;
  }

  return books[Math.floor(Math.random() * books.length)];
}
