export default function Divider() {
  return (
    // TODO: swap + for a proper decorative icon later
    <div className="flex items-center gap-4 py-6">
      <div className="flex-1 h-px bg-gold/30 relative">
        <span className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1 text-gold text-xs">
          +
        </span>
      </div>
      <span className="text-gold text-sm">✦</span>
      <div className="flex-1 h-px bg-gold/30 relative">
        <span className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1 text-gold text-xs">
          +
        </span>
      </div>
    </div>
  );
}
