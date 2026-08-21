import { NextRequest, NextResponse } from "next/server";
import { searchBooks } from "@/services/api";

// handles GET requests to /api/search. reads the search text from the URL and sends it to searchBooks().
export async function GET(request: NextRequest) {
  // gets the query parameters from the URL.
  const searchParams = request.nextUrl.searchParams;

  // gets the value after ?search= in the URL.
  const searchText = searchParams.get("search");

  // stops the request if no search text was provided.
  if (!searchText?.trim()) {
    return NextResponse.json(
      { error: "Search text is required" },
      { status: 400 },
    );
  }

  try {
    // searches for books through the service layer.
    const books = await searchBooks(searchText);

    // sends the books back to the frontend as JSON.
    return NextResponse.json(books);
  } catch (err) {
    console.error(err);

    // returns a server error if the search fails.
    return NextResponse.json({ error: "Search failed" }, { status: 500 });
  }
}
