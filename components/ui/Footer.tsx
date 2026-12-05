import Image from "next/image";
import Link from "next/link";
import Fireflies from "@/components/ui/Fireflies";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    // the forest floor at the bottom of the app, with the text on top.
    <footer className="relative mt-16">
      {/* the ground, shown at full width and its own height so the grass edge isn't cut off. */}
      <Image
        src="/images/ground.webp"
        alt=""
        aria-hidden="true"
        width={2400}
        height={587}
        className="w-full h-auto brightness-80 pointer-events-none"
      />

      <Fireflies />

      {/* the text, placed at the bottom on top of the ground. stacked on small screens. */}
      <div className="absolute inset-x-0 bottom-0 max-w-6xl mx-auto px-6 pb-10 flex flex-col md:flex-row md:items-baseline md:justify-between gap-3 drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
        <span className="font-display italic text-3xl text-gold">
          Lorehaven
        </span>

        <p className="text-sm text-beige/80">
          Designed and built by Rebecka Johansson &middot; Images created with
          AI (Google Gemini) &middot;{" "}
          <Link
            href="/privacy"
            className="underline underline-offset-4 hover:text-gold transition-colors"
          >
            Privacy
          </Link>{" "}
          &middot; &copy; {currentYear}
        </p>
      </div>
    </footer>
  );
}
