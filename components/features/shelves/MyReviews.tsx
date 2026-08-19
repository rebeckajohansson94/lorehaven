import Button from "@/components/ui/Button";

const placeholderReviews = [
  {
    id: "1",
    bookTitle: "Book title",
    rating: 4,
    text: "Review text here....",
  },
  {
    id: "2",
    bookTitle: "Book title",
    rating: 4,
    text: "Review text here....",
  },
];

export default function MyReviews() {
  return (
    <section className="py-8">
      <h2 className="text-3xl mb-6">My reviews</h2>

      {/* filled state - shown when the user has written reviews */}
      <div className="flex flex-col gap-6">
        {placeholderReviews.map((review) => (
          <div key={review.id} className="border-b border-gold/20 pb-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="font-medium">{review.bookTitle}</p>
                <span className="text-gold text-sm">
                  {"★".repeat(review.rating)}
                  {"☆".repeat(5 - review.rating)}
                </span>
              </div>

              <div className="flex gap-4 text-sm">
                <button className="text-gold underline cursor-pointer">
                  Edit
                </button>
                <button className="text-gold underline cursor-pointer">
                  Delete
                </button>
              </div>
            </div>

            <p className="text-sm text-gray-300 mt-2">{review.text}</p>
          </div>
        ))}

        <div className="flex justify-center">
          <Button variant="outline">Show more</Button>
        </div>
      </div>

      {/* empty state - shown when the user has not written any reviews yet */}
      <p className="italic text-gray-300 text-center py-8">
        No reviews yet, the archive awaits your thoughts
      </p>
    </section>
  );
}
