// server actions for writing, editing and deleting the user's reviews. "use server" makes them run on the server, even when they are called from the browser.
"use server";

import { revalidatePath } from "next/cache";
import { getSession } from "@/lib/session";
import { deleteReview, saveReview } from "@/services/review";
import type { ActionResult } from "@/types/action";
import type { Review } from "@/types/review";

// the ratings a review can have, used to check that the rating is a whole number from 1 to 5.
const ratings = [1, 2, 3, 4, 5];

// loads the pages that show reviews again, so the change shows up right away.
function refreshReviewPages(bookId: string) {
  revalidatePath("/library");
  revalidatePath(`/book/${bookId}`);
}

// saves a new review, or updates it if the user has already reviewed the book.
export async function saveReviewAction(
  review: Omit<Review, "id" | "username">,
): Promise<ActionResult> {
  const session = await getSession();

  // expected errors are returned as an answer instead of thrown, as Next.js recommends.
  if (!session) {
    return { error: "Please sign in to write a review." };
  }

  if (!review.bookId || !review.title || !review.author) {
    return { error: "This review could not be saved." };
  }

  if (!ratings.includes(review.rating)) {
    return { error: "Please choose a rating from 1 to 5 stars." };
  }

  // saves an empty or space-only text as null, so "no text" is always stored the same way.
  const reviewText = review.reviewText?.trim() || null;

  // the user id comes from the session, never from the browser, so users can only write reviews as themselves.
  await saveReview(session.user.id, { ...review, reviewText });
  refreshReviewPages(review.bookId);

  return {};
}

// deletes the user's review of a book.
export async function deleteReviewAction(
  bookId: string,
): Promise<ActionResult> {
  const session = await getSession();

  if (!session) {
    return { error: "Please sign in to delete your review." };
  }

  if (!bookId) {
    return { error: "This review could not be deleted." };
  }

  await deleteReview(session.user.id, bookId);
  refreshReviewPages(bookId);

  return {};
}
