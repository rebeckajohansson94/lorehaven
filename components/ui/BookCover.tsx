type BookCoverProps = {
  coverUrl?: string;
  title: string;
  // extra classes, like a border. the width is decided by the parent.
  className?: string;
};

// a book cover in the arch shape, used everywhere a cover is shown. zooms in on hover when a parent has "group".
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
        // slightly dimmed to blend in with the dark page, full brightness on hover.
        <img
          src={coverUrl}
          alt={title}
          className="w-full h-full object-cover brightness-90 transition duration-500 group-hover:scale-105 group-hover:brightness-100"
        />
      )}
    </div>
  );
}
