// small glowing fireflies, like the ones in the hero image. they fill their parent, so the parent needs relative.

// where each firefly sits (in percent) and how big it is. the big ones are blurred so they look closer.
const fireflies = [
  { left: 6, top: 70, size: 4 },
  { left: 14, top: 22, size: 3 },
  { left: 28, top: 85, size: 10 },
  { left: 38, top: 15, size: 4 },
  { left: 47, top: 55, size: 3 },
  { left: 55, top: 30, size: 12 },
  { left: 62, top: 80, size: 4 },
  { left: 81, top: 12, size: 3 },
  { left: 88, top: 60, size: 10 },
  { left: 94, top: 35, size: 4 },
];

type FirefliesProps = {
  className?: string;
};

export default function Fireflies({ className = "" }: FirefliesProps) {
  return (
    // className lets the parent decide when they show, for example only on hover.
    <div
      aria-hidden="true"
      className={`absolute inset-0 pointer-events-none transition-opacity duration-700 ${className}`}
    >
      {/* one span for each firefly. size is used as both width and height, so they become circles. */}
      {fireflies.map((firefly, index) => (
        <span
          key={index}
          className={`absolute rounded-full bg-gold shadow-[0_0_14px_4px_rgba(216,188,130,0.45)] ${firefly.size > 6 ? "blur-[3px] opacity-60" : ""}`}
          style={{
            left: `${firefly.left}%`,
            top: `${firefly.top}%`,
            width: firefly.size,
            height: firefly.size,
          }}
        />
      ))}
    </div>
  );
}
