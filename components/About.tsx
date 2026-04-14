"use client";

import Image from "next/image";
import { useInView } from "@/hooks/useInView";

const interests = [
  {
    label: "AI",
    icon: (
      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456z" />
      </svg>
    ),
  },
  {
    label: "Data Analysis",
    icon: (
      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
      </svg>
    ),
  },
  {
    label: "Photography",
    icon: (
      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 12.75a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0zM18.75 10.5h.008v.008h-.008V10.5z" />
      </svg>
    ),
  },
  {
    label: "Cooking",
    icon: (
      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8.25v-1.5m0 1.5c-1.355 0-2.697.056-4.024.166C6.845 8.51 6 9.473 6 10.608v2.513m6-4.871c1.355 0 2.697.056 4.024.166C17.155 8.51 18 9.473 18 10.608v2.513M15 8.25v-1.5m-6 1.5v-1.5m12 9.75-1.5.75a3.354 3.354 0 01-3 0 3.354 3.354 0 00-3 0 3.354 3.354 0 01-3 0 3.354 3.354 0 00-3 0 3.354 3.354 0 01-1.5-.75M3 13.5l1.5.75a3.354 3.354 0 003 0 3.354 3.354 0 013 0 3.354 3.354 0 003 0 3.354 3.354 0 013 0l1.5-.75M3 10.5l1.5.75a3.354 3.354 0 003 0 3.354 3.354 0 013 0 3.354 3.354 0 003 0 3.354 3.354 0 013 0l1.5-.75" />
      </svg>
    ),
  },
  {
    label: "Sports",
    icon: (
      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
      </svg>
    ),
  },
];

export default function About() {
  const [headerRef, headerInView] = useInView();
  const [imageRef, imageInView] = useInView(0.1);
  const [bioRef, bioInView] = useInView(0.1);

  return (
    <section id="about" className="py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">

        {/* Section Header */}
        <div
          ref={headerRef as React.RefObject<HTMLDivElement>}
          className={`mb-16 transition-all duration-700 ease-out ${
            headerInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <p className="text-xs font-dm tracking-[0.2em] uppercase text-subtle mb-4">
            Background
          </p>
          <h2
            className="font-playfair text-4xl md:text-5xl font-semibold text-ink"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            About Me
          </h2>
        </div>

        {/* Two-column layout */}
        <div className="grid md:grid-cols-[300px_1fr] lg:grid-cols-[360px_1fr] gap-12 lg:gap-20">

          {/* Left — Portrait */}
          <div
            ref={imageRef as React.RefObject<HTMLDivElement>}
            className={`flex-shrink-0 transition-all duration-700 ease-out ${
              imageInView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
            }`}
          >
            <div className="relative">
              <div className="absolute -bottom-4 -right-4 w-full h-full border-2 border-clay/30 pointer-events-none" />
              <div className="relative w-full aspect-[3/4] bg-paper border border-border overflow-hidden group">
                <Image
                  src="/portrait.jpg"
                  alt="Daryl Lai"
                  fill
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 360px"
                />
                <div className="absolute inset-0 bg-clay/10 group-hover:bg-clay/0 transition-colors duration-500" />
              </div>
            </div>
          </div>

          {/* Right — Bio + interests */}
          <div
            ref={bioRef as React.RefObject<HTMLDivElement>}
            className={`flex flex-col justify-center space-y-8 transition-all duration-700 ease-out delay-150 ${
              bioInView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
            }`}
          >
            {/* Heading */}
            <p
              className="font-playfair text-2xl md:text-3xl font-medium text-ink leading-snug"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Hey! I&apos;m{" "}
              <em className="italic text-subtle">Daryl</em>
            </p>

            {/* Bio */}
            <p className="text-sm md:text-base font-dm text-subtle leading-relaxed">
              I&apos;m a Year 1 student at SIT studying Applied Computing
              (FinTech) — basically obsessed with data and how it can tell
              stories or solve real problems. Outside of that, I&apos;m
              usually out with my camera exploring Singapore, cooking
              something new, or staying active. Always curious, always
              looking for the next interesting thing to dive into.
            </p>

            {/* Divider */}
            <div className="flex items-center gap-4">
              <div className="flex-1 h-px bg-border" />
              <span className="text-xs font-dm tracking-[0.2em] uppercase text-subtle">
                interests
              </span>
              <div className="flex-1 h-px bg-border" />
            </div>

            {/* Interest pills */}
            <div className="flex flex-wrap gap-2.5">
              {interests.map((item, i) => (
                <span
                  key={item.label}
                  className={`group inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border bg-paper text-xs font-dm text-subtle hover:border-clay hover:text-clay hover:bg-clay/8 transition-all duration-300 cursor-default ${
                    bioInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
                  }`}
                  style={{ transitionDelay: `${400 + i * 80}ms` }}
                >
                  <span className="text-subtle group-hover:text-clay transition-colors duration-300">
                    {item.icon}
                  </span>
                  {item.label}
                </span>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
