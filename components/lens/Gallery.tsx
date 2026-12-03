"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { LensPhoto } from "@/content/collections";

// Masonry gallery (every photo keeps its own shape) plus a full-screen
// lightbox: arrow keys, swipe left/right, swipe down or Escape to close, and
// focus returns to the last photo viewed.

/**
 * Deal photos into columns, each to the currently shortest one. Photos then
 * read roughly left to right, row by row, matching the lightbox order.
 */
function distribute(photos: LensPhoto[], columns: number) {
  const cols: { i: number; photo: LensPhoto }[][] = Array.from({ length: columns }, () => []);
  const heights = new Array(columns).fill(0);
  photos.forEach((photo, i) => {
    const shortest = heights.indexOf(Math.min(...heights));
    cols[shortest].push({ i, photo });
    heights[shortest] += photo.height / photo.width;
  });
  return cols;
}

// One layout per breakpoint, switched by CSS so the first paint is right at
// every width. Hidden layouts are display:none, so their lazy images never load.
const LAYOUTS = [
  { columns: 1, className: "flex sm:hidden", sizes: "calc(100vw - 28px)" },
  { columns: 2, className: "hidden sm:flex lg:hidden", sizes: "50vw" },
  { columns: 3, className: "hidden lg:flex", sizes: "390px" },
];

export default function Gallery({ photos, title }: { photos: LensPhoto[]; title: string }) {
  const [index, setIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const lastViewed = useRef(0);
  const swipeStart = useRef<{ x: number; y: number } | null>(null);

  const count = photos.length;
  const step = useCallback((delta: number) => setIndex((i) => (i === null ? i : (i + delta + count) % count)), [count]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || index === null) return;
    lastViewed.current = index;
    if (!dialog.open) {
      dialog.showModal();
      document.documentElement.style.overflow = "hidden";
    }
  }, [index]);

  const onClose = () => {
    document.documentElement.style.overflow = "";
    setIndex(null);
    // After the browser's own focus restore, move focus to the photo last viewed.
    requestAnimationFrame(() => {
      const buttons = gridRef.current?.querySelectorAll<HTMLButtonElement>(`button[data-index="${lastViewed.current}"]`);
      const visible = Array.from(buttons ?? []).find((b) => b.offsetParent !== null);
      visible?.focus({ preventScroll: true });
      visible?.scrollIntoView({ block: "nearest" });
    });
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") { e.preventDefault(); step(1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
  };

  const onPointerDown = (e: React.PointerEvent) => {
    swipeStart.current = { x: e.clientX, y: e.clientY };
  };
  const onPointerUp = (e: React.PointerEvent) => {
    const start = swipeStart.current;
    swipeStart.current = null;
    if (!start) return;
    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) step(dx < 0 ? 1 : -1);
    else if (dy > 80 && dy > Math.abs(dx) * 1.5) dialogRef.current?.close();
  };

  const current = index === null ? null : photos[index];

  return (
    <>
      <div ref={gridRef}>
        {LAYOUTS.map((layout) => (
          <div key={layout.columns} className={`${layout.className} gap-4 md:gap-5`}>
            {distribute(photos, layout.columns).map((col, c) => (
              <ul key={c} className="flex min-w-0 flex-1 flex-col gap-4 md:gap-5">
                {col.map(({ i, photo }) => (
                  <li key={photo.src}>
                    <button
                      type="button"
                      data-index={i}
                      onClick={() => setIndex(i)}
                      className="group block w-full cursor-zoom-in overflow-hidden bg-white/5"
                      aria-label={`Open photo ${i + 1} of ${count}: ${photo.alt}`}
                    >
                      <Image
                        src={photo.src}
                        alt=""
                        width={photo.width}
                        height={photo.height}
                        placeholder="blur"
                        blurDataURL={photo.blurDataURL}
                        sizes={layout.sizes}
                        className="h-auto w-full transition-[transform,opacity] duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.015] group-hover:opacity-90"
                      />
                    </button>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        ))}
      </div>

      <dialog ref={dialogRef} className="lightbox" aria-label={`${title} photos`} onClose={onClose} onKeyDown={onKeyDown}>
        {current && index !== null && (
          <div className="flex h-full flex-col">
            <div className="flex h-16 shrink-0 items-center justify-between px-4 md:px-6">
              <p className="text-sm tabular-nums text-[#ecebe6]/70" aria-live="polite">
                {index + 1} of {count}
              </p>
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                className="grid h-11 w-11 place-items-center rounded-full hover:bg-white/10 transition-colors"
                aria-label="Close"
                autoFocus
              >
                <svg aria-hidden width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                  <path d="M3 3l12 12M15 3L3 15" />
                </svg>
              </button>
            </div>

            <figure
              className="relative flex min-h-0 flex-1 touch-pinch-zoom select-none flex-col"
              onPointerDown={onPointerDown}
              onPointerUp={onPointerUp}
              onPointerCancel={() => (swipeStart.current = null)}
            >
              <div className="relative mx-4 min-h-0 flex-1 md:mx-20">
                <Image
                  key={current.src}
                  src={current.src}
                  alt={current.alt}
                  fill
                  sizes="100vw"
                  placeholder="blur"
                  blurDataURL={current.blurDataURL}
                  draggable={false}
                  className="lightbox-photo object-contain"
                />
              </div>
              {current.caption || current.settings ? (
                <figcaption className="px-6 pb-4 pt-3 text-center md:pb-5">
                  {current.caption && <p className="text-sm leading-relaxed text-[#ecebe6]/70">{current.caption}</p>}
                  {current.settings && (
                    <p className={`mono flex flex-wrap justify-center gap-x-5 gap-y-1 text-[11px] tracking-[.12em] text-[#ecebe6]/55 tabular-nums ${current.caption ? "mt-2" : ""}`}>
                      <span>{current.settings.camera}</span>
                      <span>{current.settings.shutter}</span>
                      <span>{current.settings.aperture}</span>
                      {current.settings.iso != null && <span>ISO {current.settings.iso}</span>}
                    </p>
                  )}
                </figcaption>
              ) : (
                <div className="h-4 md:h-6" />
              )}

              <button
                type="button"
                onClick={() => step(-1)}
                className="absolute left-2 top-1/2 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full hover:bg-white/10 transition-colors md:grid"
                aria-label="Previous photo"
              >
                <svg aria-hidden width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12.5 4l-6 6 6 6" />
                </svg>
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                className="absolute right-2 top-1/2 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full hover:bg-white/10 transition-colors md:grid"
                aria-label="Next photo"
              >
                <svg aria-hidden width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M7.5 4l6 6-6 6" />
                </svg>
              </button>
            </figure>

            {/* Phone controls sit at thumb height, Close included. */}
            <div className="flex shrink-0 justify-center gap-2 pb-5 md:hidden">
              <button type="button" onClick={() => step(-1)} className="grid h-12 w-12 place-items-center rounded-full border border-white/15" aria-label="Previous photo">
                <svg aria-hidden width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12.5 4l-6 6 6 6" />
                </svg>
              </button>
              <button type="button" onClick={() => dialogRef.current?.close()} className="grid h-12 w-12 place-items-center rounded-full border border-white/15" aria-label="Close">
                <svg aria-hidden width="16" height="16" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                  <path d="M3 3l12 12M15 3L3 15" />
                </svg>
              </button>
              <button type="button" onClick={() => step(1)} className="grid h-12 w-12 place-items-center rounded-full border border-white/15" aria-label="Next photo">
                <svg aria-hidden width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M7.5 4l6 6-6 6" />
                </svg>
              </button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
