// server actions for writing, editing and deleting the signed in user's reviews. "use server" makes every function in this file run on the server, even when it is called from a component in the browser.
"use server";

import { revalidatePath } from "next/cache";
import { getSignedInUserId } from "@/lib/session";
import { deleteReview, saveReview } from "@/services/review";
import type { Review } from "@/types/review";

// the ratings a review can have. used to check that the rating is a whole number from 1 to 5.
const ratings = [1, 2, 3, 4, 5];

// asks Next.js to load the pages that show reviews again, so the change shows up right away.
function refreshReviewPages(bookId: string) {
  revalidatePath("/library");
  revalidatePath(`/book/${bookId}`);
}

// saves a new review, or updates it if the user has already reviewed the book.
export async function saveReviewAction(
  review: Omit<Review, "id" | "username">,
): Promise<void> {
  // stops here if nobody is signed in. the user id comes from the session, never from the browser, so users can only write reviews as themselves.
  const userId = await getSignedInUserId();

  // stops if the book information is missing or the rating is not one of 1 to 5.
  if (
    !review.bookId ||
    !review.title ||
    !review.author ||
    !ratings.includes(review.rating)
  ) {
    throw new Error("Invalid review");
  }

  // saves an empty or space-only text as null, so "no text" is always stored the same way.
  const reviewText = review.reviewText?.trim() || null;

  await saveReview(userId, { ...review, reviewText });
  refreshReviewPages(review.bookId);
}

// deletes the signed in user's review of a book.
export async function deleteReviewAction(bookId: string): Promise<void> {
  const userId = await getSignedInUserId();

  if (!bookId) {
    throw new Error("Book id is required");
  }

  await deleteReview(userId, bookId);
  refreshReviewPages(bookId);
}
