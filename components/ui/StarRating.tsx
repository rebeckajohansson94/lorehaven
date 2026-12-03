import { Star } from "lucide-react";

type StarRatingProps = {
  rating: number;
};

// the five star positions shown for every rating.
const stars = [1, 2, 3, 4, 5];

// shows a rating as five stars, where the stars up to the rating are filled. used for both single reviews and the average rating.
export default function StarRating({ rating }: StarRatingProps) {
  // rounds the average to a whole star, for example 4.3 becomes 4 filled stars.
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
