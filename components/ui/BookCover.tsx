type BookCoverProps = {
  coverUrl?: string;
  title: string;
  // extra classes for the arch, for example a thicker border. the width is decided by the parent.
  className?: string;
};

// a book cover in Lorehaven's arch shape. used on book cards, the book page, Currently reading and Book Suggestion. the cover zooms in a little on hover when a parent has the class "group".
export default function BookCover({
  coverUrl,
  title,
  className = "",
}: BookCoverProps) {
  return (
    <div
      className={`w-full aspect-2/3 rounded-t-full overflow-hidden bg-night ${className}`}
    >
      {coverUrl && (
        <img
          src={coverUrl}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      )}
    </div>
  );
}
