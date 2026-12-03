"use client";

import { useEffect, useState, type MouseEvent } from "react";
import Arrow from "@/components/Arrow";
import { glideTo } from "@/lib/glide";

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

  function glide(e: MouseEvent<HTMLAnchorElement>) {
    if (glideTo(href)) e.preventDefault();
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
