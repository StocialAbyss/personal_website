"use client";

import { useEffect, useState } from "react";

const links = [
  ["Work", "#projects"],
  ["Experience", "#experience"],
  ["Photography", "#photography"],
  ["Contact", "#contact"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all ${scrolled ? "bg-[#f7f5ef]/90 backdrop-blur-xl border-b border-black/10" : ""}`}>
      <nav className="shell h-20 flex items-center justify-between">
        <a href="#home" className="font-bold tracking-[-.03em]" aria-label="Daryl Lai, home">
          Daryl Lai
        </a>

        <div className="hidden md:flex items-center gap-7">
          {links.map(([label, href]) => <a key={href} href={href} className="text-sm font-semibold hover:text-[#3157ff] transition-colors">{label}</a>)}
        </div>

        <button className="md:hidden w-11 h-11 rounded-full border border-black/20 grid place-items-center" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle navigation">
          <span className="text-xl leading-none">{open ? "×" : "≡"}</span>
        </button>
      </nav>

      {open && (
        <div className="md:hidden bg-[#f7f5ef] border-y border-black/10 px-5 py-5">
          <div className="flex flex-col gap-4">
            {links.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)} className="text-2xl font-bold tracking-tight">{label}</a>)}
          </div>
        </div>
      )}
    </header>
  );
}
