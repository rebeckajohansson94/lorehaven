import { NextResponse } from "next/server";
import { getNextObsession } from "@/services/next-obsession";

// handles GET requests to /api/next-obsession. asks getNextObsession() for one random book suggestion and sends it back to the frontend.
export async function GET() {
  try {
    // gets one random book suggestion through the service layer.
    const book = await getNextObsession();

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
