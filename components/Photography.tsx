"use client";

import { useRef, useEffect, useState } from "react";
import { useInView } from "@/hooks/useInView";

const photos = [
  { src: "/photography/DSCN2043.jpg",                  label: "Singapore",   category: "Street"       },
  { src: "/photography/DSCN2222.jpg",                  label: "Moments",     category: "Street"       },
  { src: "/photography/DSCN4158.jpg",                  label: "Captured",    category: "Travel"       },
  { src: "/photography/photo_2026-04-13_18-23-31.jpg", label: "Light",       category: "Portrait"     },
  { src: "/photography/photo_2026-04-13_18-23-36.jpg", label: "Golden Hour", category: "Landscape"    },
  { src: "/photography/photo_2026-04-13_18-23-39.jpg", label: "Wandering",   category: "Travel"       },
  { src: "/photography/photo_2026-04-13_18-23-45.jpg", label: "Urban",       category: "Architecture" },
  { src: "/photography/photo_2026-04-13_18-23-47.jpg", label: "Everyday",    category: "Street"       },
  { src: "/photography/photo_2026-04-13_18-23-50.jpg", label: "Stories",     category: "Portrait"     },
];

// Duplicate for seamless infinite loop
const loopedPhotos = [...photos, ...photos];

const SCROLL_SPEED = 0.6; // px per frame

export default function Photography() {
  const [isDragging, setIsDragging] = useState(false);

  const stripRef    = useRef<HTMLDivElement>(null);
  const rafRef      = useRef<number>(0);
  const pausedRef   = useRef(false);
  const draggingRef = useRef(false);
  const startX      = useRef(0);
  const startScroll = useRef(0);

  const [headerRef, headerInView] = useInView();
  const [stripSeen, stripInView]  = useInView(0.05);

  /* ── Infinite auto-scroll via RAF ── */
  useEffect(() => {
    const strip = stripRef.current;
    if (!strip) return;

    const tick = () => {
      if (!pausedRef.current && !draggingRef.current) {
        strip.scrollLeft += SCROLL_SPEED;
        if (strip.scrollLeft >= strip.scrollWidth / 2) {
          strip.scrollLeft = 0;
        }
      }
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  /* ── Drag-to-scroll ── */
  const onMouseDown = (e: React.MouseEvent) => {
    if (!stripRef.current) return;
    draggingRef.current = true;
    setIsDragging(true);
    startX.current      = e.pageX;
    startScroll.current = stripRef.current.scrollLeft;
  };

  const onMouseMove = (e: React.MouseEvent) => {
    if (!draggingRef.current || !stripRef.current) return;
    const delta = e.pageX - startX.current;
    stripRef.current.scrollLeft = startScroll.current - delta * 1.2;
  };

  const onMouseUp = () => {
    draggingRef.current = false;
    setIsDragging(false);
  };

  /* ── Touch drag support ── */
  const onTouchStart = (e: React.TouchEvent) => {
    if (!stripRef.current) return;
    draggingRef.current = true;
    pausedRef.current = true;
    startX.current = e.touches[0].pageX;
    startScroll.current = stripRef.current.scrollLeft;
  };

  const onTouchMove = (e: React.TouchEvent) => {
    if (!draggingRef.current || !stripRef.current) return;
    const delta = e.touches[0].pageX - startX.current;
    stripRef.current.scrollLeft = startScroll.current - delta * 1.2;
  };

  const onTouchEnd = () => {
    draggingRef.current = false;
    pausedRef.current = false;
  };

  return (
    <section id="photography" className="py-24 md:py-32 overflow-hidden">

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
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
          <h2
            className="font-playfair text-4xl md:text-5xl font-semibold text-ink"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Photography
          </h2>
          <p className="text-xs font-dm text-subtle tracking-wide hidden sm:block">
            hover to pause · drag to browse
          </p>
        </div>
      </div>

      {/* ── Film strip ── */}
      <div
        ref={stripSeen as React.RefObject<HTMLDivElement>}
        className={`transition-all duration-700 ease-out`}
        style={{
          opacity: stripInView ? 1 : 0,
          transform: stripInView ? "translateY(0)" : "translateY(2rem)",
          maskImage: "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
          WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
        }}
      >
        <div
          ref={stripRef}
          className={`flex gap-3 overflow-x-auto select-none [&::-webkit-scrollbar]:hidden ${
            isDragging ? "cursor-grabbing" : "cursor-grab"
          }`}
          style={{
            paddingLeft:  "max(24px, calc((100vw - 72rem) / 2 + 24px))",
            paddingRight: "max(24px, calc((100vw - 72rem) / 2 + 24px))",
            scrollbarWidth: "none",
          }}
          onMouseEnter={() => { pausedRef.current = true; }}
          onMouseLeave={() => { pausedRef.current = false; onMouseUp(); }}
          onMouseDown={onMouseDown}
          onMouseMove={onMouseMove}
          onMouseUp={onMouseUp}
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
        >
          {loopedPhotos.map((photo, i) => (
            <div
              key={i}
              className="flex-shrink-0 overflow-hidden h-[300px] md:h-[520px]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={photo.src}
                alt={photo.label}
                draggable={false}
                style={{
                  height: "100%",
                  width: "auto",
                  display: "block",
                  pointerEvents: "none",
                  userSelect: "none",
                }}
              />
            </div>
          ))}
        </div>

      </div>

    </section>
  );
}
