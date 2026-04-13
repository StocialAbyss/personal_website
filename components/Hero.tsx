"use client";

import { useEffect, useState } from "react";

const socialLinks = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/daryllaiwhlyk/",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    label: "GitHub",
    href: "https://github.com/daryllai28",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: "https://instagram.com/daryllai28",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
      </svg>
    ),
  },
];

export default function Hero() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 80);
    return () => clearTimeout(t);
  }, []);

  const handleScroll = (href: string) => {
    const target = document.querySelector(href);
    if (target) target.scrollIntoView({ behavior: "smooth" });
  };

  const fade = (delay: string) =>
    `transition-all duration-700 ease-out ${delay} ${
      mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
    }`;

  return (
    <section
      id="home"
      className="min-h-screen flex flex-col pt-16 border-b border-border relative overflow-hidden"
    >
      {/* ── Decorative background circles ── */}
      <div className="absolute right-[-120px] top-1/2 -translate-y-1/2 w-[480px] h-[480px] rounded-full border border-clay/20 pointer-events-none" />
      <div className="absolute right-[-220px] top-1/2 -translate-y-1/2 w-[680px] h-[680px] rounded-full border border-clay/12 pointer-events-none" />
      <div className="absolute right-[-60px] top-1/2 -translate-y-1/2 w-[280px] h-[280px] rounded-full border border-tan/30 pointer-events-none" />

      {/* ── Soft warm glow ── */}
      <div
        className="absolute right-1/4 top-1/4 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(169,139,118,0.12) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />

      {/* ── Main content ── */}
      <div className="flex-1 flex items-center">
        <div className="max-w-6xl mx-auto px-6 w-full py-16 relative">
          <div className="grid md:grid-cols-[1fr_auto] gap-10 md:gap-16 items-center">

            {/* Left */}
            <div className="space-y-7">
              {/* Eyebrow */}
              <p className={`text-xs font-dm tracking-[0.22em] uppercase text-subtle ${fade("delay-[0ms]")}`}>
                Student @ SIT Applied Computing (FinTech)
              </p>

              {/* Heading — large editorial typography */}
              <h1
                className={`font-playfair font-semibold leading-[0.96] tracking-tight text-ink
                  text-[clamp(52px,9vw,104px)]
                  ${fade("delay-[120ms]")}`}
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                Aspiring
                <br />
                Data Analyst
                <br />
                <em className="italic font-normal text-clay">&amp; Visual</em>
                <br />
                <em className="italic font-normal text-clay">Storyteller</em>
              </h1>

              {/* Bio */}
              <p className={`text-base md:text-lg text-subtle leading-relaxed max-w-lg font-dm font-light ${fade("delay-[240ms]")}`}>
                I turn data into decisions and moments into memories —
                building ML pipelines by day and chasing light with a camera
                on weekends.
              </p>

              {/* Single CTA */}
              <div className={`pt-1 ${fade("delay-[360ms]")}`}>
                <button
                  onClick={() => handleScroll("#about")}
                  className="group inline-flex items-center gap-3 px-8 py-3.5 bg-clay text-paper text-sm font-dm font-medium tracking-wide hover:bg-ink transition-colors duration-300"
                >
                  View my work
                  <svg
                    className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-300"
                    fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Right — social links only */}
            <div className={`flex md:flex-col gap-5 md:items-end ${fade("delay-[480ms]")}`}>
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-subtle hover:text-clay transition-colors duration-300 group"
                >
                  <span className="group-hover:scale-110 transition-transform duration-200">
                    {link.icon}
                  </span>
                  <span className="text-xs font-dm hidden md:inline tracking-wide">
                    {link.label}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── Bottom metadata strip ── */}
      <div className={`max-w-6xl mx-auto px-6 w-full pb-8 relative ${fade("delay-[560ms]")}`}>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-border pt-5">
          {[
            { label: "Based in", value: "Singapore" },
            { label: "Focus", value: "Data & ML" },
            { label: "Also", value: "Photography" },
          ].map((item, i) => (
            <span key={i} className="flex items-center gap-2 text-xs font-dm">
              <span className="text-subtle/50 tracking-widest uppercase">{item.label}</span>
              <span className="text-subtle">{item.value}</span>
              {i < 2 && <span className="w-px h-3 bg-border ml-3" />}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
