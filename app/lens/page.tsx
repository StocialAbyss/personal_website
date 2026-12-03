import Image from "next/image";
import Link from "next/link";
import Arrow from "@/components/Arrow";
import { collectionMeta, collections, lensHero } from "@/content/collections";

export default function LensHome() {
  return (
    <main>
      <section className="relative h-[100svh] min-h-[540px] overflow-hidden bg-black">
        <Image
          src={lensHero.src}
          alt={lensHero.alt}
          fill
          priority
          placeholder="blur"
          blurDataURL={lensHero.blurDataURL}
          sizes="100vw"
          className="object-cover object-[50%_45%]"
        />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/0 to-black/70" />
        <div className="absolute inset-x-0 bottom-0">
          <div className="shell pb-14 md:pb-20 text-[#ecebe6]">
            <h1 className="lens-display">What I see.</h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-[#ecebe6]/80">
              Photography keeps me observant: noticing patterns, light, and the small details that make a story feel human.
            </p>
            <a href="#collections" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#ecebe6] underline decoration-[#ecebe6]/40 underline-offset-[6px] hover:decoration-[#ecebe6] transition-colors">
              {collections.length} collections <Arrow dir="down" />
            </a>
          </div>
        </div>
      </section>

      <section id="collections" className="section" aria-labelledby="collections-title">
        <div className="shell">
          <h2 id="collections-title" className="lens-title">Collections</h2>
          <ul className="mt-12 grid grid-cols-1 gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3 md:mt-16">
            {collections.map((c) => (
              <li key={c.slug}>
                <Link href={`/lens/${c.slug}`} className="group block">
                  <div className="relative aspect-[4/5] overflow-hidden bg-white/5">
                    <Image
                      src={c.cover.src}
                      alt=""
                      fill
                      placeholder="blur"
                      blurDataURL={c.cover.blurDataURL}
                      sizes="(max-width: 640px) calc(100vw - 28px), (max-width: 1024px) 50vw, 380px"
                      className="object-cover transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.03]"
                    />
                  </div>
                  <h3 className="lens-serif mt-5 text-[28px] leading-tight">{c.title}</h3>
                  <p className="mt-1 text-sm text-fg-muted tabular-nums">
                    {collectionMeta(c)} · {c.photos.length} photos
                  </p>
                </Link>
              </li>
            ))}
          </ul>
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
            <p>
              More on Instagram at{" "}
              <a href="https://www.instagram.com/dryl.jpeg/" target="_blank" rel="noreferrer" className="lens-link text-fg">
                @dryl.jpeg
              </a>
              .
            </p>
            <Link href="/#projects" className="lens-link inline-flex items-center gap-2 font-semibold text-fg">
              See what I build <Arrow />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
