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
    <section id="reviews" className="py-8 my-8 scroll-mt-28">
      <p className="text-sm italic text-gold mb-3">What readers think</p>
      <h2 className="text-3xl mb-6">Ratings & Reviews</h2>

      <div className="flex gap-8">
        <div className="w-48 shrink-0 flex flex-col gap-4">
          {/* Lorehaven's own average rating, calculated with AVG() in the database. */}
          <div className="border border-gold/30 px-8 py-16 flex flex-col items-center gap-4">
            {averageRating !== null ? (
              <>
                <span className="text-4xl text-gold">{averageRating}</span>
                <StarRating rating={averageRating} />
                <span className="text-xs text-gray-300">
                  {reviews.length === 1
                    ? "Based on 1 review"
                    : `Based on ${reviews.length} reviews`}
                </span>
              </>
            ) : (
              <span className="text-sm text-gray-300 text-center">
                No ratings yet
              </span>
            )}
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

        <div className="flex-1 flex flex-col gap-6 border-l border-gold/20 pl-8">
          {reviews.length > 0 ? (
            <>
              {visibleItems.map((review) => (
                <div key={review.id} className="border-b border-gold/20 pb-6">
                  <p className="font-medium">{review.username}</p>
                  <StarRating rating={review.rating} />
                  {/* the text is optional, so it is only shown if the user wrote one. */}
                  {review.reviewText && (
                    <p className="text-sm text-gray-300 mt-2">
                      {review.reviewText}
                    </p>
                  )}
                </div>
              ))}

              {hasMore && (
                <Button
                  variant="outline"
                  onClick={loadMore}
                  className="self-start"
                >
                  Load more reviews
                </Button>
              )}
            </>
          ) : (
            <p className="text-sm text-gray-300">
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
