"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import ViewfinderHero from "@/components/lens/ViewfinderHero";
import { glideTo } from "@/lib/glide";
import type { PlayHeroShot } from "@/content/play-hero";

// The Play hero is an intro you click through. While it's up, the page can't
// scroll; trying to only pulses the "Click to continue" button. Clicking
// closes the hero through a six-bladed aperture centred on the viewfinder's
// focus box, revealing the "Collections" title card, and then scrolling comes
// back. Arriving at /lens#collections skips the intro.

const FOCUS_Y = 0.42; // matches .vf-focus top in globals.css
const DURATION = 1100; // ms for the iris to close
const TWIST = 40; // degrees the blades turn while closing

type Phase = "intro" | "closing" | "open";

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

function irisPolygon(t: number, twistOn: boolean) {
  const w = window.innerWidth;
  const h = window.innerHeight;
  const cx = w / 2;
  const cy = h * FOCUS_Y;
  // Start just big enough to cover the farthest corner.
  const reach = Math.hypot(Math.max(cx, w - cx), Math.max(cy, h - cy)) / Math.cos(Math.PI / 6);
  const r = reach * 1.02 * (1 - t);
  const twist = twistOn ? TWIST * t : 0;
  const pts = Array.from({ length: 6 }, (_, k) => {
    const a = ((k * 60 + 30 + twist) * Math.PI) / 180;
    return `${(cx + r * Math.cos(a)).toFixed(1)}px ${(cy + r * Math.sin(a)).toFixed(1)}px`;
  });
  return `polygon(${pts.join(",")})`;
}

export default function IrisStage({ shots, subtitle }: { shots: PlayHeroShot[]; subtitle: string }) {
  const front = useRef<HTMLDivElement>(null);
  const back = useRef<HTMLDivElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const [phase, setPhase] = useState<Phase>("intro");
  const [nudge, setNudge] = useState(0);

  // Linked straight to the collections: no intro.
  useEffect(() => {
    if (window.location.hash === "#collections") {
      setPhase("open");
      // Scroll once the lock has come off.
      window.setTimeout(() => document.getElementById("collections")?.scrollIntoView(), 60);
    } else window.scrollTo(0, 0);
  }, []);

  // Lock scrolling while the intro is up; attempts pulse the button.
  useEffect(() => {
    if (phase === "open") return;
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = "hidden";
    let last = 0;
    const poke = () => {
      const now = Date.now();
      if (now - last > 900) {
        last = now;
        setNudge((n) => n + 1);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (["ArrowDown", "PageDown", "End", " "].includes(e.key) && !(e.target as HTMLElement).closest("button, a")) poke();
    };
    // iOS Safari ignores overflow: hidden for touch scrolling, so block it too.
    const onTouch = (e: TouchEvent) => {
      e.preventDefault();
      poke();
    };
    window.addEventListener("wheel", poke, { passive: true });
    window.addEventListener("touchmove", onTouch, { passive: false });
    window.addEventListener("keydown", onKey);
    return () => {
      root.style.overflow = prev;
      window.removeEventListener("wheel", poke);
      window.removeEventListener("touchmove", onTouch);
      window.removeEventListener("keydown", onKey);
    };
  }, [phase]);

  const onContinue = useCallback(() => {
    if (phase !== "intro") return;
    setPhase("closing");
    const twistOn = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const start = performance.now();
    const step = (now: number) => {
      const p = clamp((now - start) / DURATION);
      const t = easeInOut(p);
      if (front.current) front.current.style.clipPath = irisPolygon(t, twistOn);
      if (back.current) {
        const o = clamp((p - 0.45) / 0.55);
        back.current.style.opacity = String(o);
        back.current.style.transform = twistOn ? `translateY(${((1 - o) * 24).toFixed(1)}px)` : "none";
      }
      if (p < 1) requestAnimationFrame(step);
      else {
        setPhase("open");
        title.current?.focus({ preventScroll: true });
      }
    };
    requestAnimationFrame(step);
  }, [phase]);

  return (
    <div className="relative h-[100svh] overflow-hidden">
      {/* Behind the iris; stays as the top of the page once it's open. */}
      <div
        ref={back}
        className="absolute inset-0 grid place-items-center px-6 text-center"
        style={phase === "open" ? undefined : { opacity: 0 }}
      >
        <div>
          <p className="mono text-xs tracking-[.14em] text-fg-muted">CONTACT SHEETS</p>
          <h2 ref={title} tabIndex={-1} className="lens-display mt-5 outline-none">
            Collections
          </h2>
          <p className="mono mt-6 text-xs tracking-[.08em] text-fg-muted md:text-sm">{subtitle}</p>
          {phase === "open" && (
            <a
              href="#collections"
              onClick={(e) => {
                if (glideTo("#collections", 1000)) e.preventDefault();
              }}
              className="reveal mono mt-12 inline-block text-xs tracking-[.14em] text-fg-muted hover:text-fg">
              SCROLL ↓
            </a>
          )}
        </div>
      </div>

      {/* The hero, closed by the iris on Continue */}
      {phase !== "open" && (
        <div ref={front} className="absolute inset-0">
          <ViewfinderHero shots={shots} active={phase === "intro"} onContinue={onContinue} nudge={nudge} />
        </div>
      )}
    </div>
  );
}
