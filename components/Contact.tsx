import Arrow from "@/components/Arrow";
import CopyEmail from "@/components/CopyEmail";

export default function Contact() {
  return (
    <section id="contact" className="section border-t border-line">
      <div className="shell grid gap-10 md:grid-cols-[1fr_1fr] md:gap-16">
        <div>
          <h2 className="section-title">Get in touch.</h2>
          <p className="mt-5 max-w-[48ch] leading-relaxed text-fg-muted md:text-lg">
            Email is the quickest way to reach me, about data, FinTech or machine learning.
          </p>
        </div>
        <div className="md:pt-2">
          <CopyEmail />
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="https://www.linkedin.com/in/daryllaiwhlyk/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-5 py-3 font-medium hover:border-fg transition-colors">
              LinkedIn <Arrow dir="up-right" />
            </a>
            <a href="https://github.com/StocialAbyss" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-5 py-3 font-medium hover:border-fg transition-colors">
              GitHub <Arrow dir="up-right" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
