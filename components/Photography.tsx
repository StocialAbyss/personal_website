"use client";

import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import { useInView } from "@/hooks/useInView";

const AUTOPLAY_MS = 5000;

const photos = [
  { src: "/photography/DSCN2043.jpg",                  label: "Singapore",    category: "Street"       },
  { src: "/photography/DSCN2222.jpg",                  label: "Moments",      category: "Street"       },
  { src: "/photography/DSCN4158.jpg",                  label: "Captured",     category: "Travel"       },
  { src: "/photography/photo_2026-04-13_18-23-31.jpg", label: "Light",        category: "Portrait"     },
  { src: "/photography/photo_2026-04-13_18-23-36.jpg", label: "Golden Hour",  category: "Landscape"    },
  { src: "/photography/photo_2026-04-13_18-23-39.jpg", label: "Wandering",    category: "Travel"       },
  { src: "/photography/photo_2026-04-13_18-23-45.jpg", label: "Urban",        category: "Architecture" },
  { src: "/photography/photo_2026-04-13_18-23-47.jpg", label: "Everyday",     category: "Street"       },
  { src: "/photography/photo_2026-04-13_18-23-50.jpg", label: "Stories",      category: "Portrait"     },
];

export default function Photography() {
  const [current, setCurrent]     = useState(0);
  const [paused, setPaused]       = useState(false);
  const [lightbox, setLightbox]   = useState<number | null>(null);
  const [headerRef, headerInView] = useInView();
  const [frameRef, frameInView]   = useInView(0.15);
  const touchStartX               = useRef(0);

  // Auto-advance — reset interval whenever slide or pause state changes
  useEffect(() => {
    if (paused) return;
    const t = setInterval(
      () => setCurrent((c) => (c + 1) % photos.length),
      AUTOPLAY_MS
    );
    return () => clearInterval(t);
  }, [paused, current]);

  // Keyboard nav for lightbox
  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") setLightbox((l) => ((l ?? 0) + 1) % photos.length);
      if (e.key === "ArrowLeft")  setLightbox((l) => ((l ?? 0) - 1 + photos.length) % photos.length);
      if (e.key === "Escape")     setLightbox(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox]);

  const goTo = (i: number) => setCurrent((i + photos.length) % photos.length);

  return (
    <>
      <section id="photography" className="py-24 md:py-32 border-b border-border bg-muted">

        {/* ── Header ── */}
        <div
          ref={headerRef as React.RefObject<HTMLDivElement>}
          className={`max-w-6xl mx-auto px-6 mb-10 transition-all duration-700 ease-out ${
            headerInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <p className="text-xs font-dm tracking-[0.2em] uppercase text-subtle mb-3">
            Visual Work
          </p>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
            <h2
              className="font-playfair text-4xl md:text-5xl font-semibold text-ink"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Photography
            </h2>
            <p className="text-sm font-dm text-subtle max-w-sm sm:text-right">
              Street scenes, portraits, and everyday moments.
            </p>
          </div>
        </div>

        {/* ── Crossfade frame ── */}
        <div
          ref={frameRef as React.RefObject<HTMLDivElement>}
          className={`transition-all duration-700 ease-out ${
            frameInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div
            className="relative h-[70vh] max-h-[680px] min-h-[420px] cursor-pointer overflow-hidden"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onClick={() => setLightbox(current)}
            onTouchStart={(e) => { touchStartX.current = e.touches[0].clientX; }}
            onTouchEnd={(e) => {
              const diff = touchStartX.current - e.changedTouches[0].clientX;
              if (Math.abs(diff) > 40) diff > 0 ? goTo(current + 1) : goTo(current - 1);
            }}
          >
            {/* Stacked images — crossfade via opacity */}
            {photos.map((photo, i) => (
              <div
                key={photo.src}
                className={`absolute inset-0 transition-opacity duration-[1200ms] ease-in-out ${
                  i === current ? "opacity-100" : "opacity-0"
                }`}
              >
                <Image
                  src={photo.src}
                  alt={photo.label}
                  fill
                  className="object-cover"
                  sizes="100vw"
                  priority={i === 0}
                />
              </div>
            ))}

            {/* Gradient — darker at bottom for caption legibility */}
            <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/10 to-transparent pointer-events-none" />

            {/* Caption — re-mounts on slide change to trigger fade-in animation */}
            <div
              key={current}
              className="absolute bottom-0 left-0 p-8 md:p-12"
              style={{ animation: "captionFade 0.6s ease forwards" }}
            >
              <p className="text-xs font-dm tracking-[0.22em] uppercase text-paper/55 mb-2">
                {photos[current].category}
              </p>
              <p
                className="font-playfair text-2xl md:text-3xl text-paper font-medium"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                {photos[current].label}
              </p>
            </div>

            {/* Dot indicators — bottom right */}
            <div
              className="absolute bottom-8 right-8 md:bottom-12 md:right-12 flex items-center gap-2"
              onClick={(e) => e.stopPropagation()}
            >
              {photos.map((_, i) => (
                <button
                  key={i}
                  onClick={() => goTo(i)}
                  aria-label={`Photo ${i + 1}`}
                  className={`rounded-full transition-all duration-400 ${
                    i === current
                      ? "w-5 h-1.5 bg-paper"
                      : "w-1.5 h-1.5 bg-paper/35 hover:bg-paper/60"
                  }`}
                />
              ))}
            </div>

            {/* Progress bar — CSS animation restarts via key */}
            <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-paper/15 pointer-events-none">
              <div
                key={`${current}-${paused}`}
                className="h-full bg-clay/80"
                style={{
                  animation: paused ? "none" : `photoProgress ${AUTOPLAY_MS}ms linear forwards`,
                  width: paused ? `${(current / photos.length) * 100}%` : undefined,
                }}
              />
            </div>
          </div>
        </div>

      </section>

      {/* ── Lightbox ── */}
      {lightbox !== null && (
        <div
          className="fixed inset-0 z-[100] bg-ink/96 flex items-center justify-center"
          onClick={() => setLightbox(null)}
        >
          {/* Close */}
          <button
            className="absolute top-5 right-5 w-9 h-9 border border-paper/25 text-paper/70 hover:text-paper hover:border-paper/60 transition-colors flex items-center justify-center"
            onClick={() => setLightbox(null)}
          >
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {/* Image */}
          <div
            className="relative w-full max-w-5xl mx-6 flex flex-col gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative w-full h-[80vh]">
              <Image
                src={photos[lightbox].src}
                alt={photos[lightbox].label}
                fill
                className="object-contain"
                sizes="90vw"
              />
            </div>
            <div className="flex items-end justify-between">
              <div>
                <p className="text-xs font-dm tracking-[0.2em] uppercase text-paper/40 mb-1">
                  {photos[lightbox].category}
                </p>
                <p className="font-playfair text-lg text-paper" style={{ fontFamily: "var(--font-playfair)" }}>
                  {photos[lightbox].label}
                </p>
              </div>
              <p className="text-xs font-dm text-paper/30">
                {lightbox + 1} / {photos.length} · esc to close
              </p>
            </div>
          </div>

          {/* Lightbox arrows */}
          <button
            className="absolute left-5 top-1/2 -translate-y-1/2 w-9 h-9 border border-paper/20 text-paper/60 hover:text-paper hover:border-paper/50 transition-colors flex items-center justify-center"
            onClick={(e) => { e.stopPropagation(); setLightbox((l) => ((l ?? 0) - 1 + photos.length) % photos.length); }}
          >
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            className="absolute right-5 top-1/2 -translate-y-1/2 w-9 h-9 border border-paper/20 text-paper/60 hover:text-paper hover:border-paper/50 transition-colors flex items-center justify-center"
            onClick={(e) => { e.stopPropagation(); setLightbox((l) => ((l ?? 0) + 1) % photos.length); }}
          >
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      )}
    </>
  );
}
