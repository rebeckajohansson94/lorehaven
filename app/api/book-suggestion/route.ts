import { NextResponse } from "next/server";
import { getBookSuggestion } from "@/services/book-suggestion";

// handles GET requests to /api/book-suggestion. asks getBookSuggestion() for one random book suggestion and sends it back to the frontend.
export async function GET() {
  try {
    // gets one random book suggestion through the service layer.
    const book = await getBookSuggestion();

    // returns a 404 response if no usable book could be found.
    if (!book) {
      return NextResponse.json(
        { error: "No book suggestion found" },
        { status: 404 },
      );
    }

    // sends the selected book back to the frontend as JSON.
    return NextResponse.json(book);
  } catch (err) {
    console.error(err);

    // returns a server error if getting a book suggestion fails.
    return NextResponse.json(
      { error: "Failed to get book suggestion" },
      { status: 500 },
    );
  }
}
