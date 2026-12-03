"use client";

import { useEffect, useRef, useState } from "react";
import ViewfinderHero from "@/components/lens/ViewfinderHero";
import type { PlayHeroShot } from "@/content/play-hero";

// The Play hero sits in a tall scroll stage. As you scroll, it stays pinned
// and closes through a six-bladed aperture centred on the viewfinder's focus
// box, revealing a "Collections" title card behind it. Progress comes from
// scroll position, so it moves only as fast as the visitor scrolls. With
// reduced motion on, the iris still follows the scroll but doesn't twist.

const FOCUS_Y = 0.42; // matches .vf-focus top in globals.css
const CLOSED_AT = 0.78; // fraction of the stage where the iris is fully shut
const TWIST = 40; // degrees the blades turn while closing

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const easeInOut = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

export default function IrisStage({ shots, subtitle }: { shots: PlayHeroShot[]; subtitle: string }) {
  const stage = useRef<HTMLDivElement>(null);
  const front = useRef<HTMLDivElement>(null);
  const back = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(true);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const update = () => {
      const el = stage.current;
      if (!el || !front.current || !back.current) return;
      const travel = el.offsetHeight - window.innerHeight;
      const p = travel > 0 ? clamp(-el.getBoundingClientRect().top / travel) : 0;

      // Iris: a hexagon whose radius shrinks to nothing as p reaches CLOSED_AT.
      const w = window.innerWidth;
      const h = window.innerHeight;
      const t = easeInOut(clamp(p / CLOSED_AT));
      if (t <= 0) {
        front.current.style.clipPath = "none";
      } else {
        const cx = w / 2;
        const cy = h * FOCUS_Y;
        // Start just big enough to cover the farthest corner, so the blades
        // show from the first bit of scroll.
        const reach = Math.hypot(Math.max(cx, w - cx), Math.max(cy, h - cy)) / Math.cos(Math.PI / 6);
        const r = reach * 1.02 * (1 - t);
        const twist = reduced.matches ? 0 : TWIST * t;
        const pts = Array.from({ length: 6 }, (_, k) => {
          const a = ((k * 60 + 30 + twist) * Math.PI) / 180;
          return `${(cx + r * Math.cos(a)).toFixed(1)}px ${(cy + r * Math.sin(a)).toFixed(1)}px`;
        });
        front.current.style.clipPath = `polygon(${pts.join(",")})`;
      }
      front.current.style.visibility = t >= 1 ? "hidden" : "visible";

      // Title card fades up over the second half.
      const o = clamp((p - 0.4) / 0.4);
      back.current.style.opacity = String(o);
      back.current.style.transform = reduced.matches ? "none" : `translateY(${((1 - o) * 28).toFixed(1)}px)`;

      setActive(p < 0.3);
    };

    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div ref={stage} className="relative h-[230svh]">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        {/* Behind the iris */}
        <div ref={back} className="absolute inset-0 grid place-items-center px-6 text-center" style={{ opacity: 0 }}>
          <div>
            <p className="mono text-xs tracking-[.14em] text-fg-muted">CONTACT SHEETS</p>
            <h2 className="lens-display mt-5">Collections</h2>
            <p className="mono mt-6 text-xs tracking-[.08em] text-fg-muted md:text-sm">{subtitle}</p>
          </div>
        </div>
        {/* The hero, masked by the iris */}
        <div ref={front} className="absolute inset-0">
          <ViewfinderHero shots={shots} active={active} />
        </div>
      </div>
    </div>
  );
}
