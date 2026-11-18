export default function Divider() {
  return (
    // two thin gold lines that fade out towards the edges, with a small star in the middle.
    <div className="flex items-center gap-4 py-10">
      <span className="flex-1 h-px bg-linear-to-r from-transparent to-gold/50" />
      <span className="text-gold text-sm">✦</span>
      <span className="flex-1 h-px bg-linear-to-l from-transparent to-gold/50" />
    </div>
  );
}
