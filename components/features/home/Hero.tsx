import Image from "next/image";
import Link from "next/link";
import Button from "@/components/ui/Button";

export default function Hero() {
  return (
    // w-screen + left-1/2 + ml-[-50vw] breaks the hero out of the layout's max width so the image covers the whole screen
    <section className="w-screen relative left-1/2 ml-[-50vw] min-h-screen flex flex-col items-center justify-center text-center gap-5 overflow-hidden">
      {/* background image, priority so it loads first since it's the first thing you see */}
      <Image
        src="/images/hero.jpg"
        alt=""
        fill
        priority
        className="object-cover -z-20"
      />

      {/* dark layer that dims the moonlight a little so the text is easier to read */}
      <div className="absolute inset-0 bg-ink/30 -z-10" />

      {/* fades the bottom of the image into the night colored page below */}
      <div className="absolute inset-x-0 bottom-0 h-64 bg-linear-to-b from-transparent to-night -z-10" />

      <p className="text-sm text-gold tracking-[0.35em] uppercase">
        A sanctuary for the devoted fantasy reader
      </p>

      <h1 className="text-7xl md:text-[10rem] lg:text-[13rem] leading-none text-gold drop-shadow-[0_2px_30px_rgba(0,0,0,0.6)]">
        Lorehaven
      </h1>

      <Link href="#search" className="mt-4">
        <Button>Start your journey</Button>
      </Link>
    </section>
  );
}
