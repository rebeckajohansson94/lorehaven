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
  // the user's earlier review of this book, or null if they have not written one. used to fill in the modal when editing.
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

  // starts with the earlier rating and text when editing, otherwise empty. 0 means no star is chosen yet.
  const [rating, setRating] = useState(existingReview?.rating ?? 0);
  const [reviewText, setReviewText] = useState(
    existingReview?.reviewText ?? "",
  );

  // saves the review and closes the modal, but only if saving worked. if it fails, the modal stays open so the text is not lost.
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
      <p className="text-sm italic text-gold">
        {existingReview ? "Edit your review" : "Write a review"}
      </p>
      <h2 className="text-2xl">{title}</h2>
      <p className="italic text-gray-300 mb-4">{author}</p>

      <div className="border-t border-gold/20 pt-4 mb-4">
        <p className="text-xs text-gold tracking-widest uppercase mb-2">
          Your rating
        </p>

        {/* one button per star. every star up to the chosen rating is filled with gold. */}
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
              {/* aria-hidden because the button already has a label, so screen readers do not read the icon too. */}
              <Star
                aria-hidden
                className={`size-7 ${star <= rating ? "fill-gold" : ""}`}
              />
            </button>
          ))}
        </div>
      </div>

      <div className="mb-6">
        <p className="text-xs text-gold tracking-widest uppercase mb-2">
          Your review{" "}
          <span className="normal-case tracking-normal text-gray-400">
            (optional)
          </span>
        </p>
        <textarea
          value={reviewText}
          onChange={(e) => setReviewText(e.target.value)}
          placeholder="Write your thoughts here....."
          rows={5}
          className="w-full bg-transparent border border-gold/30 p-3 text-white placeholder:text-gray-500 focus:outline-none focus:border-gold"
        />
      </div>

      {error && <p className="text-sm text-red-400 mb-4">{error}</p>}

      <div className="flex items-center justify-end gap-3">
        <Button variant="text" onClick={onClose}>
          Cancel
        </Button>

        {/* disabled until a star is chosen, since the rating is required. the text follows the heading, so editing says save changes. */}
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
