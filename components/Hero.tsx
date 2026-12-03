import Image from "next/image";
import Arrow from "@/components/Arrow";
import CopyEmail from "@/components/CopyEmail";

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-[100svh] items-center pt-24 pb-32">
      <div className="shell grid grid-cols-1 items-center gap-10 md:grid-cols-[1fr_auto] md:gap-16">
        {/* Floating avatar: first on phones, to the right on wider screens. */}
        <div className="reveal flex justify-center md:order-2" style={{ animationDelay: "120ms" }}>
          <div className="avatar-float relative">
            <div aria-hidden className="avatar-shadow absolute inset-x-6 -bottom-8 h-6 rounded-[50%] bg-fg/15 blur-md" />
            <Image
              src="/avatar.webp"
              alt="Daryl Lai"
              width={400}
              height={400}
              priority
              sizes="(max-width: 768px) 176px, 288px"
              className="relative h-44 w-44 rounded-full border-4 border-surface shadow-[0_18px_40px_rgba(13,17,23,.16)] md:h-72 md:w-72"
            />
          </div>
        </div>

        <div className="reveal min-w-0 text-center md:text-left">
          <h1 className="mx-auto max-w-[18ch] text-[clamp(34px,5.4vw,72px)] font-semibold leading-[1.05] tracking-[-.03em] md:mx-0">
            I&apos;m Daryl, an undergraduate at SIT studying <span className="text-accent">Applied Computing (FinTech).</span>
          </h1>
          <div className="mt-9 flex flex-wrap justify-center gap-3 md:justify-start">
            <a
              href="https://www.linkedin.com/in/daryllaiwhlyk/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-fg px-4 py-3 font-medium text-canvas hover:bg-accent transition-colors"
            >
              <svg aria-hidden width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                <path d="M3.6 5.6H1V15h2.6V5.6zM2.3 1.2a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zM15 9.4c0-2.5-.5-4-3-4-1.2 0-2 .6-2.4 1.2V5.6H7.2V15h2.5v-4.6c0-1.2.2-2.4 1.7-2.4s1.5 1.4 1.5 2.5V15H15V9.4z" />
              </svg>
              LinkedIn
            </a>
            <CopyEmail />
          </div>
        </div>
      </div>

      <a
        href="#timeline"
        className="group absolute inset-x-0 bottom-8 mx-auto flex w-max flex-col items-center gap-2 text-sm text-fg-muted hover:text-fg transition-colors"
      >
        Scroll down to find out more about me
        <span className="scroll-cue grid h-9 w-9 place-items-center rounded-full border border-line bg-surface">
          <Arrow dir="down" />
        </span>
      </a>
    </section>
  );
}
