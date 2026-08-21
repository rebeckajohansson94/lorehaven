// shared Hardcover api logic used by both text search and subgenre browsing. keeping the external api logic here avoids duplicating it in other services.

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

// describes the part of Hardcover's GraphQL response that Lorehaven uses. most fields are optional because the api may not always return all data.
export type HardcoverSearchResponse = {
  data?: {
    search?: {
      results?: {
        hits?: {
          document: HardcoverBook;
        }[];
      };
    };
  };
  errors?: {
    message: string;
  }[];
};

// genre words that are used to identify and remove children's books.
const childrenGenres = [
  "juvenile fiction",
  "children's stories",
  "children",
  "picture book",
  "middle grade",
];

// checks the book's genres against the children's genre list. everything is converted to lowercase first so the comparison is consistent.
export function isBookForChildren(genres: string[] = []): boolean {
  const lowerGenres = genres.map((genre) => genre.toLowerCase().trim());

  return childrenGenres.some((keyword) =>
    lowerGenres.some((genre) => genre.includes(keyword)),
  );
}

// checks that the book has a description that is not empty.
export function hasUsableDescription(description?: string): boolean {
  return Boolean(description && description.trim().length > 0);
}

// checks that Hardcover returned a cover image for the book.
export function hasCover(image?: { url?: string }): boolean {
  return Boolean(image?.url);
}

// combines the book's description and genres into searchable text, then checks if at least one keyword for the selected subgenre is found.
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

// sends a GraphQL query to Hardcover and returns the response.
export async function fetchFromHardcover(
  query: string,
): Promise<HardcoverSearchResponse> {
  // gets the private api key from the environment variables.
  const apiKey = process.env.HARDCOVER_API_KEY;

  if (!apiKey) {
    throw new Error("Hardcover API key is missing");
  }

  // sends the GraphQL query to Hardcover.
  const res = await fetch("https://api.hardcover.app/v1/graphql", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ query }),
  });

  // catches unsuccessful http responses, for example rate limit errors.
  if (!res.ok) {
    throw new Error(`Hardcover error: ${res.status}`);
  }

  const data: HardcoverSearchResponse = await res.json();

  // GraphQL can return errors even when the http request itself succeeded.
  if (data.errors?.length) {
    throw new Error(data.errors[0].message);
  }

  return data;
}

// searches Hardcover for one search term and one result page. page defaults to 1 when no specific page is provided.
export async function searchHardcover(
  searchTerm: string,
  page = 1,
): Promise<HardcoverBook[]> {
  // builds the GraphQL query and asks Hardcover for up to 50 books.
  const query = `
    {
      search(query: "${searchTerm}", query_type: "book", per_page: 50, page: ${page}) {
        results
      }
    }
  `;

  const data = await fetchFromHardcover(query);

  // gets the search hits, or an empty array if Hardcover returned none.
  const hits = data.data?.search?.results?.hits ?? [];

  // each hit contains a document, which is the actual book object we need.
  return hits.map((hit) => hit.document);
}
