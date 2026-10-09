export default function HeroLibrary() {
  return (
    <section className="relative bg-black h-[85vh] flex items-end justify-center">
      {/* three arches, building a window-feeling */}
      <div className="flex items-end w-full h-[90%] gap-1">
        <div className="flex-1 h-[85%] rounded-t-full bg-beige" />
        <div className="flex-1 h-full rounded-t-full bg-beige" />
        <div className="flex-1 h-[85%] rounded-t-full bg-beige" />
      </div>

      {/* overlaid text, spanning across the arches */}
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 pointer-events-none">
        <p className="text-sm text-gold tracking-widest uppercase">
          Your collection
        </p>
        <h1 className="text-7xl text-white mix-blend-difference">My Library</h1>
      </div>
    </section>
  );
}
