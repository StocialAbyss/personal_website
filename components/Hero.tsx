import Image from "next/image";
import Link from "next/link";
import Arrow from "@/components/Arrow";

export default function Hero() {
  return (
    <section id="home" className="overflow-hidden pt-28 pb-16 md:pt-32 lg:flex lg:min-h-screen lg:items-center lg:pb-10">
      <div className="shell w-full">
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-[1fr_290px] lg:gap-16">
          <div className="reveal min-w-0">
            <h1 className="display max-w-4xl">
              I turn data into <span className="text-blue">decisions.</span>
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-relaxed muted md:mt-8 md:text-xl">
              Hey, I&apos;m Daryl, a FinTech undergraduate at SIT in Singapore. I build data and machine learning systems, most
              recently{" "}
              <Link href="/work/quant-kings" className="font-semibold text-fg underline decoration-blue decoration-2 underline-offset-4 hover:text-blue transition-colors">
                a weekly downside-risk watchlist for 505 S&amp;P 500 stocks
              </Link>{" "}
              on AWS EMR.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#projects" className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 font-bold text-white hover:bg-blue transition-colors">
                See my work <Arrow dir="down" />
              </a>
              <a href="#contact" className="inline-flex items-center gap-2 rounded-full border border-ink/25 px-6 py-3.5 font-bold hover:bg-white transition-colors">
                Say hello <Arrow dir="up-right" />
              </a>
            </div>
          </div>

          <div className="reveal relative justify-self-start lg:justify-self-end" style={{ animationDelay: "140ms" }}>
            <div aria-hidden className="absolute -inset-4 rotate-6 rounded-[52%_48%_45%_55%] bg-lime md:-inset-5" />
            <div className="relative h-[216px] w-[180px] overflow-hidden rounded-[48%_52%_46%_54%] border-2 border-ink md:h-[340px] md:w-[280px]">
              <Image src="/portrait.jpg" alt="Daryl Lai" fill priority sizes="(max-width: 768px) 180px, 280px" className="object-cover object-top" />
            </div>
            <div
              aria-hidden
              className="absolute -right-6 bottom-4 grid h-[72px] w-[72px] rotate-6 place-items-center rounded-full border-2 border-ink bg-blue text-center text-[11px] font-bold leading-tight text-white md:-right-4 md:bottom-8 md:h-24 md:w-24 md:text-xs"
            >
              Data<br />+ ideas
            </div>
          </div>
        </div>

        <div className="mt-20 hidden flex-wrap justify-between gap-4 border-t border-ink/20 pt-5 text-xs font-bold uppercase tracking-[.12em] md:flex">
          <span>Python · SQL · PySpark</span>
          <span>AWS · PostgreSQL · Java</span>
        </div>
      </div>
    </section>
  );
}
