"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { PlayHeroShot } from "@/content/play-hero";

const INTERVAL = 5500; // ms each photo stays up
const BLINK = 260; // ms the shutter is closed

// The Play hero: your photos, full screen, seen as if through a camera's
// electronic viewfinder. Every few seconds the focus box locks, the shutter
// blinks and the next photo comes up with its real settings in the readout.
// With reduced motion on, photos cross-fade instead of blinking.
export default function ViewfinderHero({
  shots,
  active = true,
  onContinue,
  nudge = 0,
}: {
  shots: PlayHeroShot[];
  active?: boolean;
  /** Shows the "Click to continue" button. */
  onContinue?: () => void;
  /** Bump to pulse the continue button. */
  nudge?: number;
}) {
  const [index, setIndex] = useState(0);
  const [blink, setBlink] = useState(false);
  const [locking, setLocking] = useState(false);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const on = () => setReduced(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  useEffect(() => {
    if (paused || !active) return;
    const timers: number[] = [];
    const tick = window.setInterval(() => {
      if (document.visibilityState !== "visible") return;
      const next = () => setIndex((i) => (i + 1) % shots.length);
      if (reduced) return next();
      // Focus locks, then the shutter closes, the frame changes, and it opens.
      setLocking(true);
      timers.push(
        window.setTimeout(() => setBlink(true), 380),
        window.setTimeout(next, 380 + BLINK / 2),
        window.setTimeout(() => {
          setBlink(false);
          setLocking(false);
        }, 380 + BLINK),
      );
    }, INTERVAL);
    return () => {
      window.clearInterval(tick);
      timers.forEach(window.clearTimeout);
    };
  }, [paused, active, reduced, shots.length]);

  const shot = shots[index];
  const pad = (n: number) => String(n).padStart(3, "0");

  return (
    <section aria-label="Introduction" className="relative h-[100svh] min-h-[560px] overflow-hidden bg-black text-[#ecebe6]">
      {/* Photos, stacked; the current one is shown and slowly settles in. */}
      {shots.map((s, i) => (
        <div
          key={s.photo.src}
          aria-hidden={i !== index}
          className={`vf-photo absolute inset-0 ${i === index ? "vf-photo-on" : ""} ${reduced ? "vf-photo-fade" : ""}`}
        >
          <Image
            src={s.photo.src}
            alt={s.photo.alt}
            fill
            priority={i === 0}
            placeholder="blur"
            blurDataURL={s.photo.blurDataURL}
            sizes="100vw"
            className="object-cover"
          />
        </div>
      ))}
      <div aria-hidden className="absolute inset-0 bg-black/25" />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/40" />

      {/* Shutter */}
      <div aria-hidden className={`absolute inset-0 bg-black transition-opacity duration-[110ms] ${blink ? "opacity-100" : "opacity-0"}`} />

      {/* Viewfinder overlay */}
      <div aria-hidden className="vf-frame pointer-events-none absolute inset-x-4 bottom-4 top-20 md:inset-x-10 md:bottom-8 md:top-24">
        <span className="vf-corner left-0 top-0 border-l border-t" />
        <span className="vf-corner right-0 top-0 border-r border-t" />
        <span className="vf-corner bottom-0 left-0 border-b border-l" />
        <span className="vf-corner bottom-0 right-0 border-b border-r" />
        {/* Thirds grid, very faint */}
        <span className="absolute inset-y-0 left-1/3 w-px bg-white/[.07]" />
        <span className="absolute inset-y-0 left-2/3 w-px bg-white/[.07]" />
        <span className="absolute inset-x-0 top-1/3 h-px bg-white/[.07]" />
        <span className="absolute inset-x-0 top-2/3 h-px bg-white/[.07]" />
        {/* Focus box: turns green when it locks, like the camera's */}
        <span className={`vf-focus ${locking ? "vf-focus-lock" : ""}`} />
        <div className="mono absolute left-4 right-4 top-3 flex justify-between text-[11px] tracking-[.12em] md:left-5 md:right-5 md:top-4 md:text-xs">
          <span>{shot.camera}</span>
          <span>
            {pad(index + 1)}/{pad(shots.length)}
          </span>
        </div>
      </div>

      {/* Words and readout, inside the frame */}
      <div className="absolute inset-x-4 bottom-4 md:inset-x-10 md:bottom-8">
        <div className="px-5 pb-6 md:px-8 md:pb-8">
          <h1 className="lens-display reveal">Hi, I&apos;m Daryl.</h1>
          <p
            className="lens-serif reveal mt-4 max-w-[22ch] text-[clamp(24px,3.2vw,40px)] leading-[1.15] text-[#ecebe6]/85"
            style={{ animationDelay: "120ms" }}
          >
            Part-time learner, part-time <em>photographer</em>.
          </p>
          <a
            href="https://www.instagram.com/dryl.jpeg/"
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram, @dryl.jpeg"
            className="reveal mt-7 inline-grid h-11 w-11 place-items-center rounded-full border border-white/30 transition-colors hover:bg-[#ecebe6] hover:text-black"
            style={{ animationDelay: "240ms" }}
          >
            <svg aria-hidden width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4.2" />
              <circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" stroke="none" />
            </svg>
          </a>
          {onContinue && (
            <button
              type="button"
              onClick={onContinue}
              // Remounting on each nudge replays the pulse when someone tries to scroll.
              key={nudge}
              className={`reveal mono ml-4 inline-flex h-11 items-center gap-2 rounded-full border border-white/40 bg-white/10 px-5 align-middle text-xs tracking-[.12em] backdrop-blur-sm transition-colors hover:bg-[#ecebe6] hover:text-black ${nudge ? "vf-nudge" : ""}`}
              style={{ animationDelay: nudge ? "0ms" : "300ms" }}
            >
              CLICK TO CONTINUE
              <svg aria-hidden width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M2 6h8M7 3l3 3-3 3" />
              </svg>
            </button>
          )}

          {/* Readout bar */}
          <div className="mono mt-8 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-white/20 pt-4 text-[11px] tracking-[.12em] md:text-xs">
            <p aria-live="off" className="flex gap-5 tabular-nums">
              <span>{shot.shutter}</span>
              <span>{shot.aperture}</span>
              <span>ISO {shot.iso}</span>
            </p>
            <div className="flex items-center gap-5">
              <Link href={`/lens/${shot.collection}`} className="underline decoration-white/30 underline-offset-4 hover:decoration-current">
                {shot.collectionTitle}
              </Link>
              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                aria-pressed={paused}
                className="rounded border border-white/30 px-2 py-0.5 hover:bg-white/10"
              >
                {paused ? "Play" : "Pause"}
                <span className="sr-only"> photo slideshow</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
