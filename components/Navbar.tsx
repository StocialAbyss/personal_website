"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import ModeToggle from "@/components/ModeToggle";
import { MODE_HOME, modeFromPath, type Mode } from "@/lib/mode";

type NavLink = { label: string; href: string; external?: boolean };

const links: Record<Mode, NavLink[]> = {
  work: [
    { label: "Work", href: "/#projects" },
    { label: "Experience", href: "/#experience" },
    { label: "Contact", href: "/#contact" },
  ],
  lens: [
    { label: "Collections", href: "/lens#collections" },
    { label: "About", href: "/lens#about" },
    { label: "Instagram", href: "https://www.instagram.com/dryl.jpeg/", external: true },
  ],
};

function NavItem({ link, className, onClick }: { link: NavLink; className: string; onClick?: () => void }) {
  if (link.external) {
    return (
      <a href={link.href} target="_blank" rel="noreferrer" className={className} onClick={onClick}>
        {link.label}
      </a>
    );
  }
  return (
    <Link href={link.href} className={className} onClick={onClick}>
      {link.label}
    </Link>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const mode = modeFromPath(pathname);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  // Over the Lens hero photo the bar stays transparent with light text.
  const overPhoto = mode === "lens" && pathname === "/lens" && !scrolled && !open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open ? "bg-[var(--nav-bg)] backdrop-blur-xl border-b border-line" : "border-b border-transparent"
      } ${overPhoto ? "text-[#ecebe6]" : "text-fg"}`}
    >
      <nav className="shell h-20 flex items-center justify-between gap-4" aria-label="Main">
        <Link href={MODE_HOME[mode]} className="font-bold tracking-[-.03em] whitespace-nowrap">
          Daryl Lai
        </Link>

        <div className="flex items-center gap-3 md:gap-8">
          <ul className="hidden md:flex items-center gap-7">
            {links[mode].map((link) => (
              <li key={link.href}>
                <NavItem link={link} className="text-sm font-semibold hover:text-accent transition-colors" />
              </li>
            ))}
          </ul>

          <ModeToggle />

          <button
            type="button"
            className="md:hidden w-11 h-11 rounded-full border border-line grid place-items-center"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            <svg aria-hidden width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
              {open ? <path d="M3 3l12 12M15 3L3 15" /> : <path d="M2 5h14M2 9h14M2 13h14" />}
            </svg>
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="md:hidden border-t border-line px-5 py-5">
          <ul className="flex flex-col gap-4">
            {links[mode].map((link) => (
              <li key={link.href}>
                <NavItem link={link} onClick={() => setOpen(false)} className="text-2xl font-bold tracking-tight" />
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
