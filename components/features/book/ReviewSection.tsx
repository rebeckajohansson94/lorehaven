"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";
import StarRating from "@/components/ui/StarRating";
import ReviewModal from "./ReviewModal";
import { useAuth } from "@/hooks/useAuth";
import { usePagination } from "@/hooks/usePagination";
import type { Review } from "@/types/review";

type ReviewSectionProps = {
  bookId: string;
  title: string;
  author: string;
  reviews: Review[];
  // null if nobody has reviewed the book yet.
  averageRating: number | null;
  // decides if the button says write or edit.
  userReview: Review | null;
  isSignedIn: boolean;
};

export default function ReviewSection({
  bookId,
  title,
  author,
  reviews,
  averageRating,
  userReview,
  isSignedIn,
}: ReviewSectionProps) {
  const { signInWithGoogle } = useAuth();
  const [isModalOpen, setIsModalOpen] = useState(false);
  // shows 5 reviews at a time.
  const { visibleItems, hasMore, loadMore } = usePagination(reviews, 5);

  return (
    <section
      id="reviews"
      className="flex flex-col gap-12 pt-16 pb-24 scroll-mt-28"
    >
      <div className="flex flex-col gap-1">
        <p className="font-display italic text-2xl text-gold">
          What readers think
        </p>
        <h2 className="text-5xl md:text-6xl text-cream">Ratings & Reviews</h2>
      </div>

      <div className="flex flex-col md:flex-row gap-12">
        <div className="w-56 shrink-0 flex flex-col gap-4">
          {/* Lorehaven's own average rating, calculated with AVG() in the database. */}
          <div className="p-2 border border-gold/40 rounded-t-full">
            <div className="aspect-4/5 rounded-t-full border border-gold/15 bg-ink bg-[radial-gradient(ellipse_85%_55%_at_50%_100%,rgba(216,188,130,0.2),transparent_70%)] flex flex-col items-center justify-center gap-3 px-4 text-center">
              {averageRating !== null ? (
                <>
                  <span className="font-display italic text-6xl text-gold">
                    {averageRating}
                  </span>
                  <StarRating rating={averageRating} />
                  <span className="text-sm text-beige">
                    {reviews.length === 1
                      ? "Based on 1 review"
                      : `Based on ${reviews.length} reviews`}
                  </span>
                </>
              ) : (
                <span className="font-display italic text-xl text-beige">
                  No ratings yet
                </span>
              )}
            </div>
          </div>

          {isSignedIn ? (
            <Button variant="filled" onClick={() => setIsModalOpen(true)}>
              {userReview ? "Edit your review" : "Write a review"}
            </Button>
          ) : (
            <Button variant="outline" onClick={signInWithGoogle}>
              Sign in to review
            </Button>
          )}
        </div>

        <div className="flex-1 flex flex-col border-t border-gold/20">
          {reviews.length > 0 ? (
            <>
              {visibleItems.map((review) => (
                <div
                  key={review.id}
                  className="flex flex-col gap-2 py-8 border-b border-gold/20"
                >
                  <p className="font-display italic text-2xl text-cream">
                    {review.username}
                  </p>
                  <StarRating rating={review.rating} />
                  {/* the text is optional, so it is only shown if the user wrote one. shown like a small quote. */}
                  {review.reviewText && (
                    <p className="font-display italic text-xl leading-relaxed text-cream/90 max-w-3xl mt-1">
                      &ldquo;{review.reviewText}&rdquo;
                    </p>
                  )}
                </div>
              ))}

              {hasMore && (
                <Button
                  variant="outline"
                  onClick={loadMore}
                  className="self-start mt-8"
                >
                  Load more reviews
                </Button>
              )}
            </>
          ) : (
            <p className="font-display italic text-xl text-beige py-8">
              No reviews yet. Be the first to share your thoughts.
            </p>
          )}
        </div>
      </div>

      {isModalOpen && (
        <ReviewModal
          bookId={bookId}
          title={title}
          author={author}
          existingReview={userReview}
          onClose={() => setIsModalOpen(false)}
        />
      )}
    </section>
  );
}
