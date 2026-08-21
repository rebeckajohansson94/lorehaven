import Button from "@/components/ui/Button";
import Divider from "@/components/ui/Divider";
import GenreChips from "./GenreChips";

export default function BookInfo() {
  const genres = ["Fantasy", "Romance", "Romantasy", "High Fantasy"];

  return (
    <section className="flex gap-12 py-16">
      <div className="w-64 shrink-0 flex flex-col gap-4">
        <div className="w-full aspect-2/3 rounded-t-full overflow-hidden bg-gray-300 border-2 border-gold" />

        <div className="flex flex-col gap-3">
          <Button variant="filled">Add to TBR</Button>
          <Button variant="outline">Set as currently reading</Button>
        </div>
      </div>

      <div className="flex flex-col gap-6">
        <p className="text-sm italic text-gold">A Court of Thorns and Roses</p>

        <h1 className="text-4xl">Book title</h1>
        <p className="italic text-gray-300 -mt-4">Author name</p>

        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-1">
            <span className="text-2xl text-gold">4.6</span>
            <span className="text-gold">★</span>
            <span className="text-sm text-gray-300">on Lorehaven</span>
          </div>

          <p className="text-sm text-gray-300">No ratings from Lorehaven yet</p>

          <p className="text-xs text-gray-300">Hardcover: 4.3 ★</p>
        </div>

        <p className="text-sm text-gray-300">
          Adventure Fantasy &nbsp;•&nbsp; Romance &nbsp;•&nbsp; 624 pages
          &nbsp;•&nbsp; Published 2016
        </p>

        <Divider />

        <GenreChips genres={genres} />
        {/* <GenreChips genres={book.categories?.slice(0, 6)} /> */}

        <div className="mt-4">
          <h2 className="text-xs text-beige tracking-widest uppercase mb-4">
            About this book
          </h2>

          <p className="text-sm text-gray-300 leading-6 max-w-2xl">
            &quot;A young huntress is drawn into a dangerous magical world
            filled with fae, curses and unexpected alliances.&quot;
          </p>
        </div>
      </div>
    </section>
  );
}
