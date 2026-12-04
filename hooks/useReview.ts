// lets components write, edit and delete reviews. it calls the server actions in actions/review.ts and keeps track of saving and errors.

import { useState } from "react";
import { deleteReviewAction, saveReviewAction } from "@/actions/review";
import type { Review } from "@/types/review";

export function useReview() {
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // saves the review. returns true if it worked, so the modal knows it can close.
  async function submitReview(
    review: Omit<Review, "id" | "username">,
  ): Promise<boolean> {
    setIsSaving(true);
    setError(null);

    try {
      const result = await saveReviewAction(review);

      // expected errors come back as an answer from the action, for example a missing rating.
      if (result.error) {
        setError(result.error);
        return false;
      }

      return true;
    } catch (err) {
      // only unexpected errors end up here, for example if the database or the internet stops working.
      console.error(err);
      setError(
        "Something went wrong while saving your review. Please try again.",
      );
      return false;
    } finally {
      setIsSaving(false);
    }
  }

  // deletes the user's review of a book.
  async function removeReview(bookId: string) {
    setIsSaving(true);
    setError(null);

    try {
      const result = await deleteReviewAction(bookId);

      if (result.error) {
        setError(result.error);
      }
    } catch (err) {
      console.error(err);
      setError(
        "Something went wrong while deleting your review. Please try again.",
      );
    } finally {
      setIsSaving(false);
    }
  }

  return {
    isSaving,
    error,
    submitReview,
    removeReview,
  };
}
