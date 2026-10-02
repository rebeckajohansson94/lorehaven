// handles book searches and search-specific filtering for Hardcover. the actual api request is handled by hardcover-client.

import { fetchFromHardcover } from "@/services/hardcover-client";

// describes a book returned from Hardcover's search.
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

// describes a book returned by Hardcover's books query.
type HardcoverGenreBook = {
  id: string;
  title: string;
  description?: string;
  rating?: number;
  release_year?: number;
  pages?: number;
  users_read_count?: number;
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

// describes the structure returned by Hardcover's books query.
type HardcoverGenreData = {
  books?: HardcoverGenreBook[];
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

// searches Hardcover for one search term and one result page.
export async function searchHardcover(
  searchTerm: string,
  page = 1,
): Promise<HardcoverBook[]> {
  const safeSearchTerm = JSON.stringify(searchTerm);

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

  const searchHits = data.data?.search?.results?.hits ?? [];
  const books = searchHits.map((searchHit) => searchHit.document);

  return books;
}

// gets popular books that belong to a specific Hardcover genre.
export async function browseHardcoverGenre(
  genre: string,
): Promise<HardcoverBook[]> {
  const safeGenre = JSON.stringify(genre);

  const query = `
    {
      books(
        limit: 50
        where: {
          cached_tags: {
            _contains: {
              Genre: [{ tag: ${safeGenre} }]
            }
          }
        }
        order_by: { users_read_count: desc }
      ) {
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

  const data = await fetchFromHardcover<HardcoverGenreData>(query);
  const books = data.data?.books ?? [];

  // converts genre results to the same structure used by the rest of Lorehaven.
  return books.map((book) => ({
    id: book.id,
    title: book.title,
    author_names: book.contributions
      ?.map((contribution) => contribution.author?.name)
      .filter((name): name is string => Boolean(name)),
    description: book.description,
    rating: book.rating,
    release_year: book.release_year,
    pages: book.pages,
    genres: book.cached_tags?.Genre?.map((genre) => genre.tag),
    image: book.image,
  }));
}
