// lets components write, edit and delete reviews. the hook never talks to the database itself, it calls the server actions in actions/review.ts and keeps track of saving and errors.

import { useState } from "react";
import { deleteReviewAction, saveReviewAction } from "@/actions/review";
import type { Review } from "@/types/review";

export function useReview() {
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // sends the review to the server action. returns true if it was saved, so the modal knows it can close.
  async function submitReview(
    review: Omit<Review, "id" | "username">,
  ): Promise<boolean> {
    setIsSaving(true);
    setError(null);

    try {
      await saveReviewAction(review);
      return true;
    } catch (err) {
      console.error(err);

      setError(
        "Something went wrong while saving your review. Please try again.",
      );
      return false;
    } finally {
      // stops the saving state whether the review was saved or not.
      setIsSaving(false);
    }
  }

  // deletes the user's review of a book through the server action.
  async function removeReview(bookId: string) {
    setIsSaving(true);
    setError(null);

    try {
      await deleteReviewAction(bookId);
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
