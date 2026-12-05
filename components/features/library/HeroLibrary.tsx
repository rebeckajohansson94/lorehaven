export default function HeroLibrary() {
  return (
    // full screen hero that fades out at the bottom. pt-20 leaves about the same space under the navbar as above it.
    <section className="w-screen relative left-1/2 ml-[-50vw] h-screen pt-20 flex items-end justify-center mask-[linear-gradient(to_bottom,black_75%,transparent)]">
      {/* three arches like windows, each showing its own part of the forest image. the middle one is taller. */}
      <div className="flex items-end w-full max-w-360 h-full gap-2 px-8">
        <div className="flex-1 h-[85%] rounded-t-full border border-b-0 border-gold/40 bg-[url(/images/hero-forest.webp)] bg-cover bg-left" />
        <div className="flex-1 h-full rounded-t-full border border-b-0 border-gold/40 bg-[url(/images/hero-forest.webp)] bg-cover bg-center" />
        <div className="flex-1 h-[85%] rounded-t-full border border-b-0 border-gold/40 bg-[url(/images/hero-forest.webp)] bg-cover bg-right" />
      </div>

      {/* a soft dark glow right behind the text. */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_40%_30%_at_50%_45%,rgba(7,9,11,0.55),transparent_75%)]" />

      {/* the text on top, across the arches. */}
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 pointer-events-none">
        <p className="font-display italic text-2xl md:text-3xl text-gold drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
          Your collection
        </p>
        <h1 className="text-7xl md:text-9xl leading-none text-cream drop-shadow-[0_2px_30px_rgba(0,0,0,0.6)]">
          My Library
        </h1>
      </div>
    </section>
  );
}
