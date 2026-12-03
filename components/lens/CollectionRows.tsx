import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import Arrow from "@/components/Arrow";
import { collectionMeta, collections, type Collection } from "@/content/collections";

// Collections as contact sheets: one row per trip, with the first few frames
// side by side at a fixed height, each keeping its own shape.

const FRAMES = 5;
const pad = (n: number) => String(n).padStart(2, "0");

function Row({ c, index }: { c: Collection; index: number }) {
  const frames = c.photos.slice(0, FRAMES);
  const more = c.photos.length - frames.length;
  const href = `/lens/${c.slug}`;

  return (
    <li data-scroll="" className="cs-row grid gap-6 border-t border-line py-10 md:grid-cols-[minmax(240px,1fr)_2.4fr] md:gap-12 md:py-14">
      <div className="flex flex-col">
        <p className="mono text-xs tracking-[.14em] text-fg-muted">{pad(index + 1)}</p>
        <h3 className="lens-title mt-3">
          <Link href={href} className="hover:opacity-80 transition-opacity">
            {c.title}
          </Link>
        </h3>
        <p className="mt-2 text-sm text-fg-muted tabular-nums">
          {collectionMeta(c)} · {c.photos.length} photos
        </p>
        <p className="mt-4 line-clamp-3 max-w-[46ch] leading-relaxed text-fg-muted">{c.intro}</p>
        <Link
          href={href}
          className="mt-5 inline-flex items-center gap-2 self-start text-sm font-semibold underline decoration-[var(--line)] underline-offset-[6px] transition-colors hover:decoration-current"
        >
          View collection <Arrow />
          <span className="sr-only">: {c.title}</span>
        </Link>
      </div>

      {/* Contact-sheet strip; scrolls sideways when it doesn't fit. */}
      <div className="cs-strip -mx-4 flex snap-x gap-3 overflow-x-auto px-4 pb-2 md:mx-0 md:px-0" aria-hidden>
        {frames.map((p, i) => {
          const ratio = p.width / p.height;
          return (
            <Link
              key={p.src}
              href={href}
              tabIndex={-1}
              className="cs-frame group shrink-0 snap-start"
              style={{ "--i": i } as CSSProperties}
            >
              <span className="relative block overflow-hidden bg-white/5" style={{ height: "var(--strip-h)", aspectRatio: ratio }}>
                <Image
                  src={p.src}
                  alt=""
                  fill
                  placeholder="blur"
                  blurDataURL={p.blurDataURL}
                  sizes={`${Math.round(260 * ratio)}px`}
                  className="object-cover transition-[transform,filter] duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.04]"
                />
              </span>
              <span className="mono mt-2 block text-[10px] tracking-[.14em] text-fg-muted">
                {pad(i + 1)}
                <span className="opacity-50">A</span>
              </span>
            </Link>
          );
        })}
        {more > 0 && (
          <Link
            href={href}
            tabIndex={-1}
            className="cs-frame grid shrink-0 snap-start place-items-center border border-line px-8 text-center transition-colors hover:border-fg"
            style={{ height: "var(--strip-h)", "--i": frames.length } as CSSProperties}
          >
            <span className="mono text-xs tracking-[.12em] text-fg-muted">
              +{more}
              <br />
              MORE
            </span>
          </Link>
        )}
      </div>
    </li>
  );
}

export default function CollectionRows() {
  return (
    <section id="collections" className="section !pt-8 md:!pt-12" aria-label="Collections">
      <div className="shell">
        <ol className="cs-list border-b border-line">
          {collections.map((c, i) => (
            <Row key={c.slug} c={c} index={i} />
          ))}
        </ol>
      </div>
    </section>
  );
}
