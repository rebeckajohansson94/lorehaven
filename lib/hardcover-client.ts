// the connection to Hardcover's GraphQL api. it only sends the request, while services/hardcover.ts decides what to ask for.

// Hardcover returns data, errors or both. T lets each query decide what shape its data has.
export type HardcoverResponse<T> = {
  data?: T;
  errors?: {
    message: string;
  }[];
};

// sends a query to Hardcover together with the private api key.
export async function fetchFromHardcover<T>(
  query: string,
): Promise<HardcoverResponse<T>> {
  const apiKey = process.env.HARDCOVER_API_KEY;

  if (!apiKey) {
    throw new Error("Hardcover API key is missing");
  }

  const response = await fetch("https://api.hardcover.app/v1/graphql", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ query }),
  });

  // http errors, for example rate limits or server errors.
  if (!response.ok) {
    throw new Error(`Hardcover error: ${response.status}`);
  }

  const data: HardcoverResponse<T> = await response.json();

  // GraphQL can return its own errors even when the http request worked.
  if (data.errors?.length) {
    throw new Error(data.errors[0].message);
  }

  return data;
}
