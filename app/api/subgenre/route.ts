import { NextRequest, NextResponse } from "next/server";
import { getGenreBooks } from "@/services/hardcover";
import { subgenres } from "@/lib/subgenres";

// handles GET requests to /api/subgenre when a user selects a subgenre.
export async function GET(request: NextRequest) {
  // gets the selected subgenre from the url, for example ?name=Romantasy.
  const name = request.nextUrl.searchParams.get("name");

  // finds the matching subgenre, so only Lorehaven's own subgenres can be browsed.
  const subgenre = subgenres.find((s) => s.name === name);

  // stops the request if the subgenre does not exist.
  if (!subgenre) {
    return NextResponse.json({ error: "Unknown subgenre" }, { status: 400 });
  }

  try {
    // gets the most-read books in the subgenre and sends them back to the frontend as json.
    const books = await getGenreBooks(subgenre.name);

    return NextResponse.json(books);
  } catch (err) {
    console.error(err);

    // returns a server error if the subgenre search fails.
    return NextResponse.json(
      { error: "Subgenre search failed" },
      { status: 500 },
    );
  }
}
