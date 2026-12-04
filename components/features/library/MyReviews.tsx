"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Pencil, Trash2 } from "lucide-react";
import Button from "@/components/ui/Button";
import Fireflies from "@/components/ui/Fireflies";
import StarRating from "@/components/ui/StarRating";
import ReviewModal from "@/components/features/book/ReviewModal";
import { usePagination } from "@/hooks/usePagination";
import { useReview } from "@/hooks/useReview";
import type { Review } from "@/types/review";

type MyReviewsProps = {
  reviews: Review[];
};

export default function MyReviews({ reviews }: MyReviewsProps) {
  const { isSaving, error, removeReview } = useReview();

  // the review being edited, or null when the modal is closed.
  const [editingReview, setEditingReview] = useState<Review | null>(null);

  // shows 5 reviews at a time.
  const { visibleItems, hasMore, loadMore } = usePagination(reviews, 5);

  // asks first, since a deleted review cannot be brought back.
  function handleDelete(review: Review) {
    if (window.confirm(`Delete your review of ${review.title}?`)) {
      removeReview(review.bookId);
    }
  }

  return (
    // extra space at the top on bigger screens, to make room for the branch.
    <section className="relative pt-16 md:pt-56 pb-24">
      {/* the branch and fireflies, only on bigger screens. */}
      <div
        aria-hidden="true"
        className="hidden md:block absolute top-0 left-1/2 w-screen h-96 -translate-x-1/2 pointer-events-none"
      >
        <Fireflies />

        <Image
          src="/images/branch.webp"
          alt=""
          width={1400}
          height={368}
          className="absolute top-4 -left-20 w-5xl max-w-none h-auto brightness-75 opacity-70"
        />
      </div>

      <div className="relative flex items-end justify-between mb-12">
        <h2 className="text-5xl text-cream">My reviews</h2>

        <p className="text-beige/90">
          {reviews.length} {reviews.length === 1 ? "review" : "reviews"}
        </p>
      </div>

      {error && <p className="text-sm text-red-400 mb-4">{error}</p>}

      {reviews.length > 0 ? (
        <>
          <div className="flex flex-col border-t border-gold/20">
            {visibleItems.map((review) => (
              <div
                key={review.id}
                className="flex flex-col gap-3 py-8 border-b border-gold/20"
              >
                <div className="flex items-start justify-between gap-6">
                  <div className="flex flex-col gap-2">
                    <div className="flex flex-wrap items-baseline gap-x-3">
                      <Link
                        href={`/book/${review.bookId}`}
                        className="font-display italic text-2xl hover:text-gold transition-colors duration-300"
                      >
                        {review.title}
                      </Link>
                      <p className="text-sm text-beige/70">{review.author}</p>
                    </div>
                    <StarRating rating={review.rating} />
                  </div>

                  <div className="flex gap-5 shrink-0">
                    {/* the icons are only decoration, screen readers read the text. */}
                    <Button
                      variant="text"
                      onClick={() => setEditingReview(review)}
                    >
                      <Pencil size={14} aria-hidden="true" />
                      Edit
                    </Button>
                    <Button
                      variant="text"
                      onClick={() => handleDelete(review)}
                      disabled={isSaving}
                    >
                      <Trash2 size={14} aria-hidden="true" />
                      Delete
                    </Button>
                  </div>
                </div>

                {/* the text is optional, so it is only shown if there is one. */}
                {review.reviewText && (
                  <p className="font-display italic text-xl leading-relaxed text-cream/90 max-w-3xl">
                    &ldquo;{review.reviewText}&rdquo;
                  </p>
                )}
              </div>
            ))}
          </div>

          {hasMore && (
            <div className="flex justify-center mt-10">
              <Button variant="outline" onClick={loadMore}>
                Load more reviews
              </Button>
            </div>
          )}
        </>
      ) : (
        <p className="font-display italic text-xl text-beige text-center py-8">
          No reviews yet, the archive awaits your thoughts
        </p>
      )}

      {/* the same modal as on the book page, filled in with the review. */}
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
