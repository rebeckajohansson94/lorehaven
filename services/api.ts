import type { Book } from "@/types/book";

// describes the hardcover book data used in this file, the rest of the app only works with lorehaven's own book type.
type HardcoverBook = {
  id: string;
  title: string;
  author_names?: string[];
  description?: string;
  rating?: number;
  ratings_count?: number;
  release_year?: number;
  pages?: number;
  genres?: string[];
  image?: {
    url?: string;
  };
};

// genres that indicate children's books.
const childrenGenres = [
  "juvenile fiction",
  "children's stories",
  "children",
  "picture book",
  "middle grade",
];

// checks if any of the book's genres match the children's genre list.
function isBookForChildren(genres: string[] = []): boolean {
  // converts the genres to lowercase so the comparison is case-insensitive.
  const lowerGenres = genres.map((genre) => genre.toLowerCase().trim());

  // returns true if at least one children's keyword is found.
  return childrenGenres.some((keyword) =>
    lowerGenres.some((genre) => genre.includes(keyword)),
  );
}

// checks if hardcover has tagged the book as fantasy or romantasy. this will mainly be used later when importing books to the database.
function isFantasyGenre(genres: string[] = []): boolean {
  const lowerGenres = genres.map((genre) => genre.toLowerCase().trim());

  // the book is accepted if either fantasy or romantasy is present.
  return lowerGenres.includes("fantasy") || lowerGenres.includes("romantasy");
}

// checks that the book has a description. this can be reused both for live search and the later database import.
function hasUsableDescription(description?: string): boolean {
  return Boolean(description && description.trim().length > 0);
}

// checks that the book has a cover image.
function hasCover(image?: { url?: string }): boolean {
  return Boolean(image?.url);
}

// converts hardcover's field names into lorehaven's own book structure.
function normalizeBook(raw: HardcoverBook): Book {
  return {
    id: raw.id,
    title: raw.title,

    // hardcover stores authors in an array, Lorehaven currently uses one author.
    author: raw.author_names?.[0] ?? "Unknown author",

    // fallback values are used if Hardcover does not return optional data.
    description: raw.description ?? "",
    coverUrl: raw.image?.url,
    rating: raw.rating,
    publishedYear: raw.release_year,
    pageCount: raw.pages,
    categories: raw.genres,
  };
}

// describes the part of Hardcover's GraphQL search response that Lorehaven uses.
type HardcoverSearchResponse = {
  data?: {
    search?: {
      results?: {
        hits?: {
          document: HardcoverBook;
        }[];
      };
    };
  };
};

// sends a GraphQL query to hardcover and returns the response.
async function fetchFromHardcover(
  query: string,
): Promise<HardcoverSearchResponse> {
  const apiKey = process.env.HARDCOVER_API_KEY;

  if (!apiKey) {
    throw new Error("Hardcover API key is missing");
  }

  // sends the graphql query to hardcover's api.
  const res = await fetch("https://api.hardcover.app/v1/graphql", {
    method: "POST",

    // the api key is sent securely in the authorization header.
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },

    // graphql expects the query inside the request body as JSON.
    body: JSON.stringify({ query }),
  });

  if (!res.ok) {
    throw new Error(`Hardcover error: ${res.status}`);
  }

  // converts the jason response into javasript data.
  return res.json();
}

// searches hardcover for books matching the user's search text.
export async function searchBooks(searchText: string): Promise<Book[]> {
  const trimmedSearch = searchText.trim();

  // builds the graphql search query.
  // the search is not restricted to fantasy, so users can search the full catalog.
  const query = `
    {
      search(query: "${trimmedSearch}", query_type: "book", per_page: 20) {
        results
      }
    }
  `;

  // sends the query to hardcover.
  const data = await fetchFromHardcover(query);

  // gets the search hits from the nested GraphQL response.
  // if no hits exist, an empty array is used instead.
  const hits = data.data?.search?.results?.hits ?? [];

  // extracts the actual book object from each search hit.
  const rawBooks: HardcoverBook[] = hits.map((hit) => hit.document);

  // keeps only books that have enough data for Lorehaven, then converts them into Lorehaven's own Book type.
  return rawBooks
    .filter(
      (book) =>
        hasUsableDescription(book.description) &&
        hasCover(book.image) &&
        !isBookForChildren(book.genres),
    )
    .map(normalizeBook);
}
