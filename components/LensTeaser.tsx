"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { MouseEvent } from "react";
import Arrow from "@/components/Arrow";
import { runModeTransition } from "@/lib/modeTransition";

// Cross-link into Lens mode: three photos, each opening its collection.
const photos = [
  { src: "/lens/taiwan-2025/dscf3078.jpg", alt: "Rows of lit lanterns seen from above over a tiled roof", href: "/lens/taiwan-2025", title: "Taipei & Sun Moon Lake" },
  { src: "/lens/hong-kong-2024/dscn5973.jpg", alt: "Stilt houses and moored boats along a creek in Tai O", href: "/lens/hong-kong-2024", title: "Hong Kong & Tai O" },
  { src: "/lens/qingyuan-2023/dscn2979.jpg", alt: "Mist drifting over a lake below a wooded shore", href: "/lens/qingyuan-2023", title: "Qingyuan" },
];

export default function LensTeaser() {
  const router = useRouter();

  // Same aperture transition as the nav toggle, opening from the click point.
  function go(href: string, event: MouseEvent<HTMLAnchorElement>) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
    event.preventDefault();
    runModeTransition(() => router.push(href), { x: event.clientX, y: event.clientY });
  }

  return (
    <section id="lens-teaser" className="section bg-[#0f0f0e] text-[#ecebe6]">
      <div className="shell">
        <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h2 className="section-title max-w-2xl">Away from the keyboard, I take photos.</h2>
          <Link
            href="/lens"
            onClick={(e) => go("/lens", e)}
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-[#ecebe6] px-6 py-3.5 font-bold text-ink hover:bg-white transition-colors md:self-auto"
          >
            Switch to Lens <Arrow />
          </Link>
        </div>

        <ul className="grid grid-cols-1 gap-x-4 gap-y-8 sm:grid-cols-3">
          {photos.map((photo) => (
            <li key={photo.src}>
              <Link href={photo.href} onClick={(e) => go(photo.href, e)} className="group block">
                <div className="relative aspect-[4/5] overflow-hidden bg-black">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 640px) 92vw, 380px"
                    className="object-cover transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.03]"
                  />
                </div>
                <p className="mt-3 inline-flex items-center gap-2 font-semibold">
                  {photo.title} <Arrow />
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
