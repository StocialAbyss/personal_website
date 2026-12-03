"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { LensPhoto } from "@/content/collections";

// Masonry gallery (every photo keeps its own shape) plus a full-screen
// lightbox: arrow keys, swipe, Escape to close, focus returns to the photo.
export default function Gallery({ photos, title }: { photos: LensPhoto[]; title: string }) {
  const [index, setIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggers = useRef<(HTMLButtonElement | null)[]>([]);
  const lastOpened = useRef(0);
  const swipeStart = useRef<{ x: number; y: number } | null>(null);

  const count = photos.length;
  const step = useCallback((delta: number) => setIndex((i) => (i === null ? i : (i + delta + count) % count)), [count]);

  const open = (i: number) => {
    lastOpened.current = i;
    setIndex(i);
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (index !== null && !dialog.open) {
      dialog.showModal();
      document.documentElement.style.overflow = "hidden";
    }
    if (index !== null) lastOpened.current = index;
  }, [index]);

  const onClose = () => {
    document.documentElement.style.overflow = "";
    setIndex(null);
    triggers.current[lastOpened.current]?.focus();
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
  };

  const current = index === null ? null : photos[index];

  return (
    <>
      <ul className="columns-1 gap-4 sm:columns-2 lg:columns-3 md:gap-5">
        {photos.map((photo, i) => (
          <li key={photo.src} className="mb-4 break-inside-avoid md:mb-5">
            <button
              ref={(el) => { triggers.current[i] = el; }}
              type="button"
              onClick={() => open(i)}
              className="group block w-full overflow-hidden bg-white/5 cursor-zoom-in"
              aria-label={`Open photo ${i + 1} of ${count}: ${photo.alt}`}
            >
              <Image
                src={photo.src}
                alt=""
                width={photo.width}
                height={photo.height}
                placeholder="blur"
                blurDataURL={photo.blurDataURL}
                sizes="(max-width: 640px) calc(100vw - 28px), (max-width: 1024px) 50vw, 390px"
                className="h-auto w-full transition-[transform,opacity] duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.015] group-hover:opacity-90"
              />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        className="lightbox"
        aria-label={`${title} photos`}
        onClose={onClose}
        onKeyDown={onKeyDown}
      >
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
              className="relative flex min-h-0 flex-1 touch-pan-y select-none flex-col"
              onPointerDown={onPointerDown}
              onPointerUp={onPointerUp}
              onPointerCancel={() => (swipeStart.current = null)}
            >
              <div className="relative min-h-0 flex-1 mx-4 md:mx-20">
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
              <figcaption className="min-h-14 px-6 py-4 text-center text-sm leading-relaxed text-[#ecebe6]/70">
                {current.caption ?? <span className="sr-only">{current.alt}</span>}
              </figcaption>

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

            <div className="flex shrink-0 justify-center gap-2 pb-5 md:hidden">
              <button type="button" onClick={() => step(-1)} className="grid h-12 w-12 place-items-center rounded-full border border-white/15" aria-label="Previous photo">
                <svg aria-hidden width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12.5 4l-6 6 6 6" />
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
