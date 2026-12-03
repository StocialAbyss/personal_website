import Image from "next/image";
import Link from "next/link";
import Arrow from "@/components/Arrow";
import { collectionMeta, collections } from "@/content/collections";

export default function LensHome() {
  return (
    <main>
      <section className="relative flex min-h-[100svh] items-center overflow-hidden">
        {/* The camera, cut out of its white studio background, floating behind the words. */}
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-[12%] w-[92vw] -translate-x-1/2 opacity-40 md:left-auto md:right-[2%] md:top-1/2 md:w-[min(620px,48vw)] md:-translate-x-0 md:-translate-y-1/2 md:opacity-70"
        >
          <div className="play-camera">
            <Image src="/play/xt30.webp" alt="" width={612} height={420} priority sizes="(max-width: 768px) 92vw, 720px" className="h-auto w-full" />
          </div>
        </div>
        <div className="shell relative pt-40 pb-24 md:py-32">
          <h1 className="lens-display reveal">Hi, I&apos;m Daryl.</h1>
          <p className="lens-serif reveal mt-5 max-w-[22ch] text-[clamp(26px,3.4vw,42px)] leading-[1.15] text-fg-muted" style={{ animationDelay: "120ms" }}>
            Part-time learner, part-time <em>photographer</em>.
          </p>
          <a
            href="https://www.instagram.com/dryl.jpeg/"
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram, @dryl.jpeg"
            className="reveal mt-10 inline-grid h-12 w-12 place-items-center rounded-full border border-[var(--line)] text-fg transition-colors hover:bg-fg hover:text-canvas"
            style={{ animationDelay: "240ms" }}
          >
            <svg aria-hidden width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4.2" />
              <circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" stroke="none" />
            </svg>
          </a>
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
