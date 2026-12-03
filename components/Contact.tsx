import Arrow from "@/components/Arrow";
import CopyEmail from "@/components/CopyEmail";

export default function Contact() {
  return (
    <section id="contact" className="section">
      <div className="shell">
        <div className="relative overflow-hidden rounded-[32px] border-2 border-ink bg-pink p-7 md:p-14">
          <span aria-hidden className="absolute -right-8 -top-12 select-none text-[180px] font-extrabold leading-none text-white/35">
            @
          </span>
          <div className="relative max-w-4xl">
            <h2 className="section-title">Say hello.</h2>
            <p className="mt-7 max-w-2xl text-lg leading-relaxed md:text-xl">
              Email is the quickest way to reach me, about data, FinTech, machine learning or photos. I&apos;m also on LinkedIn and
              GitHub.
            </p>
            <CopyEmail className="mt-9" />
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="https://www.linkedin.com/in/daryllaiwhlyk/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-ink bg-white px-6 py-3.5 font-bold hover:bg-lime transition-colors">
                LinkedIn <Arrow dir="up-right" />
              </a>
              <a href="https://github.com/StocialAbyss" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-ink bg-white px-6 py-3.5 font-bold hover:bg-lime transition-colors">
                GitHub <Arrow dir="up-right" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
