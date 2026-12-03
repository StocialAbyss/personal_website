"use client";

import { useEffect } from "react";

// Fades elements marked data-scroll in as they enter the viewport and out as
// they leave it, sliding from whichever edge they are crossing. With reduced
// motion on, globals.css drops the slide and keeps only a soft fade.
export default function ScrollReveal() {
  useEffect(() => {
    const root = document.documentElement;
    const elements = document.querySelectorAll<HTMLElement>("[data-scroll]");

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const el = entry.target as HTMLElement;
          if (entry.isIntersecting) el.dataset.scroll = "in";
          else el.dataset.scroll = entry.boundingClientRect.top < 0 ? "above" : "below";
        }
      },
      { rootMargin: "-6% 0px -6% 0px" },
    );

    elements.forEach((el) => observer.observe(el));
    root.classList.add("scroll-anim");
    return () => {
      observer.disconnect();
      root.classList.remove("scroll-anim");
      elements.forEach((el) => (el.dataset.scroll = ""));
    };
  }, []);

  return null;
}
