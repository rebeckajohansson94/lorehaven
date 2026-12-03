import { Star } from "lucide-react";

type StarRatingProps = {
  rating: number;
};

// the five star positions shown for every rating.
const stars = [1, 2, 3, 4, 5];

// a rating shown as five stars, filled up to the rating.
export default function StarRating({ rating }: StarRatingProps) {
  // rounds to a whole star, for example 4.3 becomes 4 filled stars.
  const filledStars = Math.round(rating);

  return (
    // the label lets screen readers read the rating as text instead of five separate icons.
    <div
      className="flex gap-0.5 text-gold"
      aria-label={`${rating} out of 5 stars`}
    >
      {stars.map((star) => (
        <Star
          key={star}
          aria-hidden
          className={`size-4 ${star <= filledStars ? "fill-gold" : ""}`}
        />
      ))}
    </div>
  );
}
