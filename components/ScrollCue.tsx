"use client";

import { useEffect, useState } from "react";
import Arrow from "@/components/Arrow";

// "Scroll down" prompt at the bottom of the hero. Fades out as soon as the
// visitor starts scrolling, and comes back at the very top.
export default function ScrollCue({ href }: { href: string }) {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const onScroll = () => setHidden(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a
      href={href}
      aria-hidden={hidden || undefined}
      tabIndex={hidden ? -1 : undefined}
      className={`absolute inset-x-0 bottom-8 mx-auto flex w-max flex-col items-center gap-2 text-sm text-fg-muted transition-[opacity,transform] duration-500 ease-[cubic-bezier(.16,1,.3,1)] hover:text-fg ${
        hidden ? "pointer-events-none translate-y-2 opacity-0" : "opacity-100"
      }`}
    >
      Scroll down to find out more about me
      <span className="scroll-cue grid h-9 w-9 place-items-center rounded-full border border-line bg-surface">
        <Arrow dir="down" />
      </span>
    </a>
  );
}
