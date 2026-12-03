import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Gallery from "@/components/lens/Gallery";
import { collections, formatMonth, getCollection } from "@/content/collections";

export const dynamicParams = false;

export function generateStaticParams() {
  return collections.map((c) => ({ trip: c.slug }));
}

type Props = { params: Promise<{ trip: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = getCollection((await params).trip);
  if (!c) return {};
  const title = `${c.place}, ${formatMonth(c.date)} — Lens`;
  return {
    title,
    description: c.intro,
    openGraph: { title, description: c.intro, images: [{ url: c.cover.src, width: c.cover.width, height: c.cover.height, alt: c.cover.alt }] },
  };
}

export default async function CollectionPage({ params }: Props) {
  const c = getCollection((await params).trip);
  if (!c) notFound();

  const i = collections.indexOf(c);
  const next = collections[(i + 1) % collections.length];

  return (
    <main className="pt-32 md:pt-40">
      <div className="shell">
        <Link href="/lens#collections" className="inline-flex items-center gap-2 text-sm font-semibold text-fg-muted hover:text-fg transition-colors">
          <svg aria-hidden width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M10 3L5 8l5 5" />
          </svg>
          All collections
        </Link>

        <header className="mt-10 grid gap-6 border-b border-line pb-12 md:mt-14 md:grid-cols-[1fr_1fr] md:items-end md:gap-16 md:pb-16">
          <div>
            <h1 className="lens-display">{c.place}</h1>
            <p className="mt-4 text-fg-muted tabular-nums">
              {formatMonth(c.date)} · {c.photos.length} photos
            </p>
          </div>
          <p className="max-w-[52ch] text-lg leading-relaxed text-fg-muted">{c.intro}</p>
        </header>

        <div className="mt-12 md:mt-16">
          <Gallery photos={c.photos} title={`${c.place}, ${formatMonth(c.date)}`} />
        </div>

        {next.slug !== c.slug && (
          <Link href={`/lens/${next.slug}`} className="group mt-20 mb-8 flex items-center justify-between gap-6 border-t border-line pt-10 md:mt-28">
            <div>
              <p className="text-sm font-semibold text-fg-muted">Next collection</p>
              <p className="lens-title mt-2">{next.place}</p>
              <p className="mt-1 text-sm text-fg-muted tabular-nums">{formatMonth(next.date)}</p>
            </div>
            <div className="relative hidden aspect-[4/3] w-56 shrink-0 overflow-hidden bg-white/5 sm:block">
              <Image
                src={next.cover.src}
                alt=""
                fill
                placeholder="blur"
                blurDataURL={next.cover.blurDataURL}
                sizes="224px"
                className="object-cover transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.03]"
              />
            </div>
          </Link>
        )}
      </div>
    </main>
  );
}
