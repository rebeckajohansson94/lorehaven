import Button from "@/components/ui/Button";

export default function Hero() {
  return (
    <section className="flex flex-col items-center justify-center text-center gap-4 min-h-screen">
      <p className="text-sm text-[#c9a961] tracking-widest uppercase">
        A sanctuary for the devoted fantasy reader
      </p>

      <h1 className="text-6xl">Lorehaven</h1>

      <Button>Start your journey</Button>
    </section>
  );
}
