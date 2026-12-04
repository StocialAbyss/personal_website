import Image from "next/image";
import ScrollCue from "@/components/ScrollCue";

const SKILLS = ["Python", "SQL", "PySpark", "AWS", "PostgreSQL", "FastAPI", "XGBoost", "React", "C# / .NET", "R"];

const button =
  "inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-4 py-3 font-medium hover:border-fg transition-colors";

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-[100svh] items-center pt-24 pb-36">
      <div data-scroll="" className="shell grid grid-cols-1 items-center gap-10 md:grid-cols-[1fr_auto] md:gap-16">
        {/* Floating photo: first on phones, to the right on wider screens. */}
        <div className="reveal flex justify-center md:order-2" style={{ animationDelay: "120ms" }}>
          <div className="avatar-float relative">
            <div aria-hidden className="avatar-shadow absolute inset-x-8 -bottom-8 h-6 rounded-[50%] bg-fg/15 blur-md" />
            <Image
              src="/portrait.jpg"
              alt="Daryl Lai in front of the Blue Mosque in Istanbul"
              width={853}
              height={1280}
              priority
              sizes="(max-width: 768px) 200px, 300px"
              className="relative h-auto w-[200px] rounded-2xl border-4 border-surface shadow-[0_18px_40px_rgba(13,17,23,.16)] md:w-[300px]"
            />
          </div>
        </div>

        <div className="reveal min-w-0 text-center md:text-left">
          <h1 className="mx-auto max-w-[18ch] text-[clamp(34px,5.4vw,72px)] font-semibold leading-[1.05] tracking-[-.03em] md:mx-0">
            I&apos;m Daryl, an undergraduate at SIT studying <span className="text-accent">Applied Computing (FinTech).</span>
          </h1>
          <div className="mt-9 flex flex-wrap justify-center gap-3 md:justify-start">
            <a href="https://www.linkedin.com/in/daryllaiwhlyk/" target="_blank" rel="noreferrer" className={button}>
              <svg aria-hidden width="18" height="18" viewBox="0 0 24 24" fill="#0A66C2">
                <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z" />
              </svg>
              LinkedIn
            </a>
            <a href="https://github.com/StocialAbyss" target="_blank" rel="noreferrer" className={button}>
              <svg aria-hidden width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.4-4-1.4-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.7 18.3 5 18.3 5c.7 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3" />
              </svg>
              GitHub
            </a>
          </div>
          {/* Tools from the projects and roles below, for skimmers and keyword search. */}
          <p className="mono mx-auto mt-6 max-w-[46ch] text-xs leading-relaxed tracking-[.04em] text-fg-muted md:mx-0">
            <span className="sr-only">Skills: </span>
            {SKILLS.join(" · ")}
          </p>
        </div>
      </div>

      <ScrollCue href="#timeline" />
    </section>
  );
}
