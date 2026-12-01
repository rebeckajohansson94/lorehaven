"use client";

import Button from "@/components/ui/Button";
import ReviewModal from "./ReviewModal";

const placeholderReviews = [
  {
    id: "1",
    username: "Username",
    rating: 4,
    text: "Review text here....",
  },
  {
    id: "2",
    username: "Username",
    rating: 4,
    text: "Review text here....",
  },
];

export default function ReviewSection() {
  return (
    <section id="reviews" className="py-8 my-8 scroll-mt-28">
      <p className="text-sm italic text-gold mb-3">What readers think</p>
      <h2 className="text-3xl mb-6">Ratings & Reviews</h2>

      <div className="flex gap-8">
        <div className="w-48 shrink-0 flex flex-col gap-4">
          <div className="border border-gold/30 px-8 py-16 flex flex-col items-center gap-4">
            <span className="text-4xl text-gold">4.3</span>
            <span className="text-gold">★ ★ ★ ★</span>
            <span className="text-xs text-gray-300">via HardCover API</span>
          </div>

          <Button variant="filled">Write a review</Button>
        </div>

        <div className="flex-1 flex flex-col gap-6 border-l border-gold/20 pl-8">
          {/* review list shown based on ternary later */}
          {placeholderReviews.map((review) => (
            <div key={review.id} className="border-b border-gold/20 pb-6">
              <p className="font-medium">{review.username}</p>
              <span className="text-gold text-sm">★ ★ ★ ★ ☆</span>
              <p className="text-sm text-gray-300 mt-2">{review.text}</p>
            </div>
          ))}

          <button className="text-sm text-gold underline self-end cursor-pointer">
            Show more
          </button>

          <p className="text-sm text-gray-300">No reviews yet</p>
        </div>
      </div>

      {/* Modal test */}
      {/* <ReviewModal onClose={() => {}} /> */}
    </section>
  );
}
