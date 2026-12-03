import Image from "next/image";
import Link from "next/link";
import Arrow from "@/components/Arrow";

// Plain facts, each true today. Update when they change.
const facts = [
  { label: "Studying", value: "BSc Applied Computing (FinTech)", sub: "Singapore Institute of Technology, Year 2" },
  { label: "Working", value: "Student Advisor", sub: "AIA" },
  { label: "Focus", value: "Data and ML engineering", sub: "Quant and FinTech systems" },
];

export default function Hero() {
  return (
    <section id="home" className="pt-28 pb-16 md:pt-36 md:pb-24">
      <div className="shell">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1fr_340px] lg:gap-20">
          <div className="reveal min-w-0">
            <h1 className="display max-w-[14ch]">I turn data into decisions.</h1>
            <p className="mt-7 max-w-[56ch] text-lg leading-relaxed text-fg-muted md:text-xl">
              I&apos;m Daryl Lai, a FinTech undergraduate in Singapore building data pipelines, machine learning models and
              the systems around them. Most recently:{" "}
              <Link href="/work/quant-kings" className="font-medium text-fg underline decoration-accent decoration-2 underline-offset-4 hover:text-accent transition-colors">
                a weekly downside-risk watchlist for 505 S&amp;P 500 stocks
              </Link>
              , built on AWS EMR.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#timeline" className="inline-flex items-center gap-2 rounded-lg bg-fg px-5 py-3 font-medium text-canvas hover:bg-accent transition-colors">
                See my timeline <Arrow dir="down" />
              </a>
              <a href="#contact" className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-5 py-3 font-medium hover:border-fg transition-colors">
                Get in touch
              </a>
            </div>
          </div>

          <figure className="reveal relative mx-auto w-full max-w-[300px] lg:max-w-none" style={{ animationDelay: "120ms" }}>
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-line bg-surface">
              <Image src="/portrait.jpg" alt="Daryl Lai" fill priority sizes="(max-width: 1024px) 300px, 340px" className="object-cover object-top" />
            </div>
          </figure>
        </div>

        <dl className="mt-16 grid grid-cols-1 overflow-hidden rounded-2xl border border-line bg-surface sm:grid-cols-3 md:mt-20">
          {facts.map((fact, i) => (
            <div key={fact.label} className={`p-6 md:p-7 ${i > 0 ? "border-t border-line sm:border-l sm:border-t-0" : ""}`}>
              <dt className="mono text-xs text-fg-muted">{fact.label}</dt>
              <dd className="mt-3">
                <span className="block font-semibold leading-snug">{fact.value}</span>
                <span className="mt-1 block text-sm text-fg-muted">{fact.sub}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
