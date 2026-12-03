"use client";

import { useEffect, useState, type MouseEvent } from "react";
import Arrow from "@/components/Arrow";

const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

// "Scroll down" prompt at the bottom of the hero. Clicking glides down to the
// target section; the prompt fades out once the visitor starts scrolling and
// comes back at the very top.
export default function ScrollCue({ href }: { href: string }) {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const onScroll = () => setHidden(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Animate the scroll ourselves so the glide happens in every browser, rather
  // than relying on CSS scroll-behavior (which some setups turn off).
  function glide(e: MouseEvent<HTMLAnchorElement>) {
    const target = document.querySelector<HTMLElement>(href);
    if (!target) return;
    e.preventDefault();
    const from = window.scrollY;
    const to = target.getBoundingClientRect().top + from;
    const duration = 900;
    const start = performance.now();
    const root = document.documentElement;
    const previous = root.style.scrollBehavior;
    root.style.scrollBehavior = "auto";
    const step = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      window.scrollTo(0, from + (to - from) * easeInOutCubic(t));
      if (t < 1) requestAnimationFrame(step);
      else {
        root.style.scrollBehavior = previous;
        history.replaceState(null, "", href);
        target.focus({ preventScroll: true });
      }
    };
    requestAnimationFrame(step);
  }

  return (
    <a
      href={href}
      onClick={glide}
      aria-hidden={hidden || undefined}
      tabIndex={hidden ? -1 : undefined}
      className={`absolute inset-x-0 bottom-8 mx-auto flex w-max flex-col items-center gap-2 text-sm text-fg-muted transition-[opacity,transform] duration-500 ease-[cubic-bezier(.16,1,.3,1)] ${
        hidden ? "pointer-events-none translate-y-2 opacity-0" : "opacity-100"
      }`}
    >
      Scroll down to find out more about me
      <Arrow dir="down" />
    </a>
  );
}
