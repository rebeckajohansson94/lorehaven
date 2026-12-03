// server actions for writing, editing and deleting the signed in user's reviews. "use server" makes every function in this file run on the server, even when it is called from a component in the browser.
"use server";

import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { auth } from "@/lib/auth";
import { deleteReview, saveReview } from "@/services/review";
import type { Review } from "@/types/review";

// the ratings a review can have. used to check that the rating is a whole number from 1 to 5.
const ratings = [1, 2, 3, 4, 5];

// saves a new review, or updates it if the user has already reviewed the book.
export async function saveReviewAction(
  review: Omit<Review, "id" | "username">,
): Promise<void> {
  // checks who is signed in. Next.js recommends checking this inside every server action, since anyone can call them.
  const session = await auth.api.getSession({ headers: await headers() });

  // only signed in users can write reviews.
  if (!session) {
    throw new Error("Not signed in");
  }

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

  // the user id comes from the session, never from the browser, so users can only write reviews as themselves.
  await saveReview(session.user.id, { ...review, reviewText });

  // asks Next.js to load the book page and My Library again, so the new review shows up right away.
  revalidatePath(`/book/${review.bookId}`);
  revalidatePath("/library");
}

// deletes the signed in user's review of a book.
export async function deleteReviewAction(bookId: string): Promise<void> {
  // checks who is signed in, the same way as when saving.
  const session = await auth.api.getSession({ headers: await headers() });

  // only signed in users can delete reviews.
  if (!session) {
    throw new Error("Not signed in");
  }

  // stops if no book id was provided.
  if (!bookId) {
    throw new Error("Book id is required");
  }

  // the user id comes from the session, so users can only delete their own reviews.
  await deleteReview(session.user.id, bookId);

  // loads the book page and My Library again, so the deleted review disappears right away.
  revalidatePath(`/book/${bookId}`);
  revalidatePath("/library");
}
