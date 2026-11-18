export default function HeroLibrary() {
  return (
    <section className="w-screen relative left-1/2 ml-[-50vw] bg-night h-[85vh] flex items-end justify-center">
      {/* three arches, building a window-feeling. each arch shows its own part of the hero image */}
      <div className="flex items-end w-full max-w-360 h-[90%] gap-2 px-8">
        <div className="flex-1 h-[85%] rounded-t-full border border-b-0 border-gold/40 bg-[url(/images/hero.jpg)] bg-cover bg-left" />
        <div className="flex-1 h-full rounded-t-full border border-b-0 border-gold/40 bg-[url(/images/hero.jpg)] bg-cover bg-center" />
        <div className="flex-1 h-[85%] rounded-t-full border border-b-0 border-gold/40 bg-[url(/images/hero.jpg)] bg-cover bg-right" />
      </div>

      {/* dark layer that dims the image a little so the text is easier to read */}
      <div className="absolute inset-0 bg-ink/30 pointer-events-none" />

      {/* fades the bottom of the arches into the black page below */}
      <div className="absolute inset-x-0 bottom-0 h-32 bg-linear-to-b from-transparent to-night pointer-events-none" />

      {/* overlaid text, spanning across the arches */}
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 pointer-events-none">
        <p className="text-sm text-gold tracking-[0.35em] uppercase">
          Your collection
        </p>
        <h1 className="text-7xl md:text-9xl leading-none text-gold drop-shadow-[0_2px_30px_rgba(0,0,0,0.6)]">
          My Library
        </h1>
      </div>
    </section>
  );
}
