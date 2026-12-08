"use client";

import { useState } from "react";
import { Star } from "lucide-react";
import Modal from "@/components/ui/Modal";
import Button from "@/components/ui/Button";
import { useReview } from "@/hooks/useReview";
import type { Review } from "@/types/review";

type ReviewModalProps = {
  bookId: string;
  title: string;
  author: string;
  // the user's earlier review, or null. fills in the modal when editing.
  existingReview: Review | null;
  onClose: () => void;
};

// the five stars a user can pick from.
const stars = [1, 2, 3, 4, 5];

export default function ReviewModal({
  bookId,
  title,
  author,
  existingReview,
  onClose,
}: ReviewModalProps) {
  const { isSaving, error, submitReview } = useReview();
  // starts with the earlier review when editing. 0 means no star is chosen yet.
  const [rating, setRating] = useState(existingReview?.rating ?? 0);
  const [reviewText, setReviewText] = useState(
    existingReview?.reviewText ?? "",
  );

  // closes the modal only if saving worked, so the text isn't lost if it fails.
  async function handleSubmit() {
    const saved = await submitReview({
      bookId,
      title,
      author,
      rating,
      reviewText,
    });

    if (saved) {
      onClose();
    }
  }

  return (
    <Modal onClose={onClose}>
      <div className="flex flex-col gap-1 mb-6">
        <p className="font-display italic text-xl text-gold">
          {existingReview ? "Edit your review" : "Write a review"}
        </p>
        <h2 className="text-4xl text-cream">{title}</h2>
        <p className="font-display italic text-xl text-beige">{author}</p>
      </div>

      <div className="flex flex-col gap-2 border-t border-gold/20 pt-6 mb-6">
        <p className="font-display italic text-xl text-gold">Your rating</p>

        {/* one button per star, filled up to the chosen rating. */}
        <div className="flex gap-1">
          {stars.map((star) => (
            <button
              key={star}
              type="button"
              onClick={() => setRating(star)}
              aria-label={`Rate ${star} out of 5`}
              aria-pressed={rating === star}
              className="text-gold cursor-pointer"
            >
              <Star
                aria-hidden
                className={`size-7 ${star <= rating ? "fill-gold" : ""}`}
              />
            </button>
          ))}
        </div>
      </div>

      {/* a label connected to the textarea with htmlFor and id, so screen readers know what the field is for. */}
      <div className="flex flex-col gap-2 mb-6">
        <label
          htmlFor="review-text"
          className="font-display italic text-xl text-gold"
        >
          Your review{" "}
          <span className="font-sans not-italic text-sm text-beige/70">
            (optional)
          </span>
        </label>
        <textarea
          id="review-text"
          value={reviewText}
          onChange={(e) => setReviewText(e.target.value)}
          placeholder="Write your thoughts here....."
          rows={5}
          className="w-full bg-ink/40 border border-gold/30 p-3 text-cream placeholder:text-beige/70 focus:outline-none focus:border-gold transition-colors duration-300"
        />
      </div>

      {error && <p className="text-sm text-red-400 mb-4">{error}</p>}

      <div className="flex items-center justify-end gap-3">
        <Button variant="text" onClick={onClose}>
          Cancel
        </Button>

        {/* disabled until a star is chosen, since the rating is required. */}
        <Button
          variant="filled"
          onClick={handleSubmit}
          disabled={rating === 0 || isSaving}
        >
          {isSaving
            ? "Saving..."
            : existingReview
              ? "Save changes"
              : "Submit review"}
        </Button>
      </div>
    </Modal>
  );
}
