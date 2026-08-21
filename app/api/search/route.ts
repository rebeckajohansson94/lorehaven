import { NextRequest, NextResponse } from "next/server";

import { searchBooks } from "@/services/api";

// handles search requests from the client. this route acts as the middle layer between the client and hardcover, so the private hardcover api key never needs to be exposed in the browser.
export async function GET(request: NextRequest) {
  // gets the url parameters from the incoming request, example: /api/search?search=Fourth+Wing
  const searchParams = request.nextUrl.searchParams;

  // gets the value belonging to the "search" parameter. in the example above, searchText becomes "fourth wing".
  const searchText = searchParams.get("search");

  // stops empty searches before making an unnecessary request to hardcover.
  if (!searchText?.trim()) {
    return NextResponse.json(
      { error: "Search text is required" },
      { status: 400 },
    );
  }

  try {
    // sends the search text to the book service, where the actual hardcover api request is made.
    const books = await searchBooks(searchText);

    // sends the finished book array back to the client as json.
    return NextResponse.json(books);
  } catch (err) {
    // logs the original error on the server for debugging.
    console.error(err);

    // sends a 500 response back to the client if the search fails.
    return NextResponse.json({ error: "Search failed" }, { status: 500 });
  }
}
