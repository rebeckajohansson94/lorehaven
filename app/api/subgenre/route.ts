import { NextRequest, NextResponse } from "next/server";
import { searchBySubgenre } from "@/services/api";
import { subgenres } from "@/lib/subgenres";

// handles requests to /api/subgenre when a user selects a subgenre.
export async function GET(request: NextRequest) {
  // gets the selected subgenre label from the url, for example ?label=Romantasy.
  const label = request.nextUrl.searchParams.get("label");

  // finds the matching subgenre and its Hardcover genre.
  const subgenre = subgenres.find((s) => s.label === label);

  // stops the request if the subgenre does not exist.
  if (!subgenre) {
    return NextResponse.json({ error: "Unknown subgenre" }, { status: 400 });
  }

  try {
    // gets popular books from the selected Hardcover genre.
    const books = await searchBySubgenre(subgenre);

    // sends the matching books back to the frontend as json.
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
