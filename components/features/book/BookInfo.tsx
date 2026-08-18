import Button from "@/components/ui/Button";
import TropeChips from "./TropeChips";
import Divider from "@/components/ui/Divider";

export default function BookInfo() {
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
          {/* rating showed based on ternary later */}
          <div className="flex items-center gap-2">
            <span className="text-2xl text-gold">4.6</span>
            <span className="text-gold">★ ★ ★ ★ ★</span>
            <span className="text-sm text-gray-300">
              2,847 ratings on Lorehaven
            </span>
          </div>

          <p className="text-sm text-gray-300">No ratings from Lorehaven yet</p>
          <p className="text-xs text-gray-300">
            Google Books: 4.3 ★ (312 ratings)
          </p>
          <p className="text-xs text-gray-300">
            No ratings from Google Books yet
          </p>
        </div>

        <p className="text-sm text-gray-300">
          Fantasy &nbsp;•&nbsp; Romance &nbsp;•&nbsp; 624 pages &nbsp;•&nbsp;
          Published 2016 &nbsp;•&nbsp; Bloomsbury
        </p>
        <Divider />
        <TropeChips />
      </div>
    </section>
  );
}
