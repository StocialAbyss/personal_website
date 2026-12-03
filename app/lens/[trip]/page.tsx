import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Arrow from "@/components/Arrow";
import Gallery from "@/components/lens/Gallery";
import { collectionMeta, collections, formatMonth, getCollection } from "@/content/collections";

export const dynamicParams = false;

const pad = (n: number) => String(n).padStart(2, "0");

export function generateStaticParams() {
  return collections.map((c) => ({ trip: c.slug }));
}

type Props = { params: Promise<{ trip: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = getCollection((await params).trip);
  if (!c) return {};
  const title = `${c.title}, ${formatMonth(c.date)} — Play`;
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
    <main className="pt-24 md:pt-40">
      <div className="shell">
        <Link href="/lens#collections" className="inline-flex items-center gap-2 text-sm font-semibold text-fg-muted hover:text-fg transition-colors">
          <Arrow dir="left" /> All collections
        </Link>

        <header className="mt-6 grid gap-4 border-b border-line pb-8 md:mt-14 md:grid-cols-[1fr_1fr] md:items-end md:gap-16 md:pb-16">
          <div>
            <p className="mono mb-4 text-xs tracking-[.14em] text-fg-muted tabular-nums md:mb-6">
              {pad(i + 1)} / {pad(collections.length)}
            </p>
            <h1 className="lens-display">{c.title}</h1>
            <p className="mt-3 text-fg-muted tabular-nums md:mt-4">
              {collectionMeta(c)} · {c.photos.length} photos
            </p>
          </div>
          <p className="max-w-[52ch] leading-relaxed text-fg-muted md:text-lg">{c.intro}</p>
        </header>

        <div className="mt-8 md:mt-16">
          <Gallery photos={c.photos} title={`${c.title}, ${formatMonth(c.date)}`} />
        </div>

        {next.slug !== c.slug && (
          <Link href={`/lens/${next.slug}`} className="group mt-20 mb-8 flex items-center justify-between gap-6 border-t border-line pt-10 md:mt-28">
            <div>
              <p className="text-sm font-semibold text-fg-muted">
                Next collection <span className="mono ml-2 text-xs font-normal tracking-[.14em] tabular-nums">{pad(collections.indexOf(next) + 1)}</span>
              </p>
              <p className="lens-title mt-2">{next.title}</p>
              <p className="mt-1 text-sm text-fg-muted tabular-nums">{collectionMeta(next)}</p>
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
