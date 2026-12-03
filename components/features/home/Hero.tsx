import Image from "next/image";
import Link from "next/link";
import Button from "@/components/ui/Button";

export default function Hero() {
  return (
    // full screen hero that fades out at the bottom into the page background.
    <section className="isolate w-screen relative left-1/2 ml-[-50vw] min-h-screen flex flex-col items-center justify-center text-center gap-5 overflow-hidden mask-[linear-gradient(to_bottom,black_85%,transparent)]">
      {/* the forest image, priority so it loads first since it's the first thing you see. */}
      <Image
        src="/images/hero-forest.webp"
        alt=""
        fill
        priority
        className="object-cover -z-20"
      />

      {/* a light dark layer over the image, so the text is easier to read. */}
      <div className="absolute inset-0 bg-ink/10 -z-10" />

      {/* a soft dark glow right behind the text. */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_45%_35%_at_50%_50%,rgba(7,9,11,0.6),transparent_75%)]" />

      <p className="font-display italic text-2xl md:text-3xl text-gold drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
        A sanctuary for the devoted fantasy reader
      </p>

      <h1 className="text-7xl md:text-[10rem] lg:text-[13rem] leading-none text-cream drop-shadow-[0_2px_30px_rgba(0,0,0,0.6)]">
        Lorehaven
      </h1>

      <Link href="#search" className="mt-4">
        <Button className="bg-ink/40 backdrop-blur-sm">
          Start your journey
        </Button>
      </Link>
    </section>
  );
}
