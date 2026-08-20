import { NextRequest, NextResponse } from "next/server";
import { getFantasyBooks } from "@/services/api";
import { tropeKeywords } from "@/lib/tropeKeywords";

// handles requests from the useSearch hook and passes the search data to the server-side book service.
export async function GET(request: NextRequest) {
  // gets the search values that the hook sent through the URL.
  const searchParams = request.nextUrl.searchParams;
  const searchText = searchParams.get("search") ?? undefined;
  const desiredCount = Number(searchParams.get("count")) || 10;
  const selectedTropeLabels = searchParams.getAll("trope");

  // converts the selected trope names into the full Trope objects, including their keywords used for filtering.
  const selectedTropes = tropeKeywords.filter((trope) =>
    selectedTropeLabels.includes(trope.label),
  );

  // sends the search data to the book service and returns the finished book results back to the hook as JSON.
  try {
    const books = await getFantasyBooks(
      desiredCount,
      searchText,
      selectedTropes,
    );

    return NextResponse.json(books);
  } catch (err) {
    console.error(err);

    return NextResponse.json({ error: "Search failed" }, { status: 500 });
  }
}
