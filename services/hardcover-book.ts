// handles fetching one specific book from Hardcover. the actual api request is handled by hardcover-client.

import { fetchFromHardcover } from "@/services/hardcover-client";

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
