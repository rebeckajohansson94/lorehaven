"use client";

import { useState } from "react";
import Link from "next/link";
import StarRating from "@/components/ui/StarRating";
import ReviewModal from "@/components/features/book/ReviewModal";
import { useReview } from "@/hooks/useReview";
import type { Review } from "@/types/review";

type MyReviewsProps = {
  reviews: Review[];
};

export default function MyReviews({ reviews }: MyReviewsProps) {
  const { isSaving, error, removeReview } = useReview();

  // the review that is being edited, or null when the modal is closed.
  const [editingReview, setEditingReview] = useState<Review | null>(null);

  // asks the user before deleting, since a deleted review cannot be brought back.
  function handleDelete(review: Review) {
    if (window.confirm(`Delete your review of ${review.title}?`)) {
      removeReview(review.bookId);
    }
  }

  return (
    <section className="py-8">
      <h2 className="text-3xl mb-6">My reviews</h2>

      {error && <p className="text-sm text-red-400 mb-4">{error}</p>}

      {/* shows the user's reviews if there are any, otherwise the empty message. */}
      {reviews.length > 0 ? (
        <div className="flex flex-col gap-6">
          {reviews.map((review) => (
            <div key={review.id} className="border-b border-gold/20 pb-6">
              <div className="flex items-start justify-between">
                <div className="flex flex-col gap-1">
                  {/* the title links to the book page, so the user can read the book's other reviews. */}
                  <Link
                    href={`/book/${review.bookId}`}
                    className="font-medium hover:text-gold transition-colors"
                  >
                    {review.title}
                  </Link>
                  <p className="text-sm italic text-gray-300">
                    {review.author}
                  </p>
                  <StarRating rating={review.rating} />
                </div>

                <div className="flex gap-4 text-sm">
                  <button
                    type="button"
                    onClick={() => setEditingReview(review)}
                    className="text-gold underline hover:text-cream transition-colors cursor-pointer"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(review)}
                    disabled={isSaving}
                    className="text-gold underline hover:text-cream transition-colors cursor-pointer disabled:opacity-50"
                  >
                    Delete
                  </button>
                </div>
              </div>

              {/* only shown if the user wrote a text, since the text is optional. */}
              {review.reviewText && (
                <p className="text-sm text-gray-300 mt-2">
                  {review.reviewText}
                </p>
              )}
            </div>
          ))}
        </div>
      ) : (
        <p className="italic text-gray-300 text-center py-8">
          No reviews yet, the archive awaits your thoughts
        </p>
      )}

      {/* the same modal as on the book page, filled in with the review being edited. */}
      {editingReview && (
        <ReviewModal
          bookId={editingReview.bookId}
          title={editingReview.title}
          author={editingReview.author}
          existingReview={editingReview}
          onClose={() => setEditingReview(null)}
        />
      )}
    </section>
  );
}
