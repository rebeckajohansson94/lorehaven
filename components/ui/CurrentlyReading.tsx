import Link from "next/link";
import Button from "./Button";

export default function CurrentlyReading() {
  return (
    <section className="py-16">
      <p className="text-sm italic text-gold">Welcome back</p>
      <h2 className="text-3xl mb-6">Currently reading</h2>

      {/* filled state - shown when a book is set as currently reading */}
      <div className="flex items-center gap-12">
        <div className="w-48 shrink-0">
          <div className="w-full aspect-2/3 rounded-t-full overflow-hidden bg-gray-300 border-2 border-gold" />
        </div>

        <div className="flex flex-col gap-3">
          <h3 className="text-2xl">Book title</h3>
          <p className="italic text-gray-300 -mt-2">Author name</p>

          <div className="flex flex-wrap gap-2">
            <span className="px-3 py-1 border border-gold text-gold text-xs uppercase tracking-wide">
              Adventure Fantasy
            </span>

            <span className="px-3 py-1 border border-gold text-gold text-xs uppercase tracking-wide">
              Romantasy
            </span>

            <span className="px-3 py-1 border border-gold text-gold text-xs uppercase tracking-wide">
              High Fantasy
            </span>
          </div>

          <div className="flex items-center gap-4 mt-2">
            <Button variant="filled">View details &amp; review</Button>
            <Button variant="outline">Mark as read</Button>
            <button className="text-sm text-gold underline cursor-pointer">
              Remove
            </button>
          </div>
        </div>
      </div>

      {/* empty state - shown when no book is currently being read */}
      <div className="flex flex-col items-center gap-3 text-center">
        <div className="w-48 aspect-2/3 rounded-t-full border-2 border-dashed border-gold/40 flex items-center justify-center">
          <span className="text-gold text-2xl">+</span>
        </div>

        <p className="italic text-gray-300">No book added yet</p>
        <p className="text-sm text-gray-300">
          Search for a book and set it as currently reading
        </p>
        <Link href="/#search">
          <Button variant="outline" className="mt-2">
            Search for a book
          </Button>
        </Link>
      </div>
    </section>
  );
}
