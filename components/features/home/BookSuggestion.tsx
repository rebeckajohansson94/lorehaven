import Button from "@/components/ui/Button";

const placeholderTropes = [
  "Fae",
  "Political marriage",
  "Dragons",
  "Dark romance",
];

export default function BookSuggestion() {
  return (
    <section className="w-screen relative left-1/2 ml-[-50vw] bg-[#e8e0d8] text-black">
      <div className="max-w-6xl mx-auto px-6 flex items-center gap-16 py-20">
        <div className="flex-1 flex flex-col gap-6">
          <p className="text-sm font-medium text-[#8a6a1a] tracking-widest uppercase">
            The archive has chosen for you
          </p>

          <h2 className="text-4xl">Your next obsession</h2>

          <p className="text-gray-700 italic">
            &quot;A fierce general sworn to protect a kingdom she despises. A
            fae lord who collects debts - and hearts. One night to survive. A
            lifetime of consequences.&quot;
          </p>

          <div className="flex flex-wrap gap-3">
            {placeholderTropes.map((trope) => (
              <span
                key={trope}
                className="px-4 py-2 border border-[#8a6a1a] text-[#8a6a1a] font-medium text-sm cursor-pointer"
              >
                {trope}
              </span>
            ))}
          </div>

          <div className="flex gap-3 my-5">
            <Button variant="filled" className="bg-[#8a6a1a]! text-white!">
              Add to TBR
            </Button>
            <Button
              variant="outline"
              className="border-[#8a6a1a]! text-[#8a6a1a]! font-medium"
            >
              Show another
            </Button>
          </div>
        </div>

        <div className="flex flex-col items-center w-50">
          <div className="w-full aspect-2/3 rounded-t-full overflow-hidden bg-gray-300 border-2 border-[#c9a961] mb-1" />
          <div className="text-center">
            <p className="font-medium">Book title</p>
            <p className="text-sm text-gray-600">Author name</p>
          </div>
        </div>
      </div>
    </section>
  );
}
