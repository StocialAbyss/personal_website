import { about } from "@/content/about";

// A short introduction between the hero and the projects. Copy lives in
// content/about.ts.
export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="scroll-mt-16 border-t border-line py-16 md:py-24">
      <div className="shell grid gap-6 md:grid-cols-[minmax(160px,1fr)_3fr] md:gap-12">
        <h2 id="about-title" data-scroll="" className="mono text-xs tracking-[.14em] text-fg-muted md:pt-1.5">
          ABOUT ME
        </h2>
        <div data-scroll="" className="max-w-[62ch] space-y-5 text-[17px] leading-relaxed md:text-lg">
          {about.map((para) => (
            <p key={para}>{para}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
