import { education, experience } from "@/content/profile";

export default function About() {
  return (
    <section id="experience" className="section">
      <div className="shell">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-[.72fr_1.28fr] lg:gap-24">
          <div>
            <h2 className="section-title">Learning by doing.</h2>
            <p className="mt-7 max-w-[46ch] text-lg leading-relaxed muted">
              I&apos;m pursuing a BSc in Applied Computing (FinTech) at the Singapore Institute of Technology after completing a
              Diploma in Big Data and Analytics at Temasek Polytechnic.
            </p>

            <h3 className="mt-12 text-xl font-extrabold tracking-[-.03em]">Education</h3>
            <ul className="mt-4 border-t-2 border-ink">
              {education.map((item) => (
                <li key={item.school} className="border-b border-ink/20 py-5">
                  <p className="font-bold">{item.award}</p>
                  <p className="mt-1 muted">
                    {item.school}
                    {item.status && <span> · {item.status}</span>}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-extrabold tracking-[-.03em]">Experience</h3>
            <ol className="mt-4 border-t-2 border-ink">
              {experience.map((item) => (
                <li
                  key={`${item.company}-${item.role}`}
                  className="grid grid-cols-1 gap-3 border-b border-ink/20 py-7 sm:grid-cols-[150px_1fr] sm:gap-8"
                >
                  <p className="text-sm font-bold muted tabular-nums">{item.dates}</p>
                  <div>
                    <p className="text-xl font-extrabold tracking-[-.03em] md:text-2xl">{item.role}</p>
                    <p className="mt-1 font-bold">{item.company}</p>
                    {item.detail && <p className="mt-3 max-w-[65ch] leading-relaxed muted">{item.detail}</p>}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
