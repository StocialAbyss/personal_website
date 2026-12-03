import Image from "next/image";
import Link from "next/link";

// Placeholder Lens home for the mode system (step 3). Step 5 replaces the
// collections section with the grid from content/collections.ts.
export default function LensHome() {
  return (
    <main>
      <section className="relative h-[100svh] min-h-[540px] overflow-hidden">
        <Image
          src="/photography/DSCN4158.jpg"
          alt="A pavilion reflected in a still pond, with green hills behind"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[50%_55%]"
        />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/0 to-black/75" />
        <div className="absolute inset-x-0 bottom-0">
          <div className="shell pb-14 md:pb-20 text-[#ecebe6]">
            <h1 className="lens-display">What I see.</h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-[#ecebe6]/80">
              Photography keeps me observant: noticing patterns, light, and the small details that make a story feel human.
            </p>
          </div>
        </div>
      </section>

      <section id="collections" className="section">
        <div className="shell">
          <h2 className="lens-title">Collections</h2>
          <p className="mt-5 max-w-xl leading-relaxed text-fg-muted">
            Trips from Taiwan, Hong Kong, Qingyuan and Chongqing are being edited and will appear here as collections.
          </p>
        </div>
      </section>

      <section id="about" className="section border-t border-line">
        <div className="shell grid gap-10 md:grid-cols-[1fr_1.2fr] md:gap-20">
          <h2 className="lens-title">About</h2>
          <div className="max-w-xl space-y-5 leading-relaxed text-fg-muted">
            <p>
              I&apos;m Daryl, a FinTech undergraduate in Singapore. By day I build data and machine learning systems; this is
              what I notice when I&apos;m away from the keyboard.
            </p>
            <Link
              href="/#projects"
              className="inline-flex items-center gap-2 font-semibold text-fg underline decoration-line underline-offset-[6px] hover:decoration-accent transition-colors"
            >
              See what I build <span className="arrow inline-block" aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
