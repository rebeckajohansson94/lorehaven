// shared connection to Hardcover's GraphQL api. this file only handles the request itself, not what kind of book data that is asked for.

// Hardcover always returns data, errors, or both. T lets each query decide what shape its own data has.
export type HardcoverResponse<T> = {
  data?: T;
  errors?: {
    message: string;
  }[];
};

// sends a GraphQL query created by the search or book service to Hardcover. the specific query is created in another file and passed in here.
export async function fetchFromHardcover<T>(
  query: string,
): Promise<HardcoverResponse<T>> {
  const apiKey = process.env.HARDCOVER_API_KEY;

  if (!apiKey) {
    throw new Error("Hardcover API key is missing");
  }

  // sends the query together with the private api key.
  const response = await fetch("https://api.hardcover.app/v1/graphql", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ query }),
  });

  // catches normal http errors, for example rate limits or server errors.
  if (!response.ok) {
    throw new Error(`Hardcover error: ${response.status}`);
  }

  const data: HardcoverResponse<T> = await response.json();

  // GraphQL can return its own errors even when the http request succeeded.
  if (data.errors?.length) {
    throw new Error(data.errors[0].message);
  }

  return data;
}
