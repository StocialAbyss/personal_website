"use client";

import { useEffect } from "react";

// Fades elements marked data-scroll in as they enter the viewport and out as
// they leave it, sliding from whichever edge they are crossing. With reduced
// motion on, globals.css drops the slide and keeps only a soft fade.
export default function ScrollReveal() {
  useEffect(() => {
    const root = document.documentElement;
    const observed = new Set<HTMLElement>();

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const el = entry.target as HTMLElement;
          if (entry.isIntersecting) el.dataset.scroll = "in";
          else el.dataset.scroll = entry.boundingClientRect.top < 0 ? "above" : "below";
        }
      },
      { rootMargin: "-6% 0px -6% 0px" },
    );

    // Watch every marked element, including ones React swaps in later.
    const scan = () => {
      document.querySelectorAll<HTMLElement>("[data-scroll]").forEach((el) => {
        if (observed.has(el)) return;
        observed.add(el);
        io.observe(el);
      });
      observed.forEach((el) => {
        if (!el.isConnected) {
          io.unobserve(el);
          observed.delete(el);
        }
      });
    };
    // After a jump (a link, Home/End), off-screen elements get no observer
    // callback, so keep their side current: they then slide in from the edge
    // they actually enter by.
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        observed.forEach((el) => {
          if (el.dataset.scroll === "in") return;
          el.dataset.scroll = el.getBoundingClientRect().top < 0 ? "above" : "below";
        });
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });
    root.classList.add("scroll-anim");

    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
      mo.disconnect();
      io.disconnect();
      root.classList.remove("scroll-anim");
      observed.forEach((el) => (el.dataset.scroll = ""));
    };
  }, []);

  return null;
}
