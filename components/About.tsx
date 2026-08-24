"use client";

import { useInView } from "@/hooks/useInView";

const experience = [
  {
    dates: "May — Aug 2026",
    role: "FinTech Intern",
    company: "AIA",
    detail: "Built an automated Google Apps Script outreach workflow, evaluated lead-generation platforms, and supported the design and AWS backend of an internal activity dashboard.",
  },
  {
    dates: "Jul 2023 — May 2025",
    role: "Combat Engineer Corporal",
    company: "41 SAR, Singapore Armed Forces",
    detail: "Supported mission-critical engineering tasks under time pressure; received an AUTC CO Coin and achieved IPPT Gold.",
  },
  {
    dates: "Dec 2022 — Feb 2023",
    role: "School Attachment",
    company: "I-Magination Solutions",
    detail: "Developed C#/.NET MVC features across the software lifecycle, integrated SQL databases, and supported testing, debugging, and documentation.",
  },
  {
    dates: "Jul — Nov 2022",
    role: "Machine Learning Intern",
    company: "Accounting and Corporate Regulatory Authority",
    detail: "Translated business and compliance requirements into Python data workflows, developed financial-risk models, and validated data integrity across multiple sources.",
  },
];

const skills = ["Python", "SQL", "C#", "Java", "Dataiku", "Power BI", "Tableau", "AWS", "Google Cloud", "ETL", "NLP", "Git"];

export default function About() {
  const [ref, visible] = useInView(0.06);
  return (
    <section id="experience" className="section">
      <div ref={ref as React.RefObject<HTMLDivElement>} className={`shell transition-all duration-700 ${visible ? "opacity-100" : "opacity-0 translate-y-8"}`}>
        <div className="grid grid-cols-1 lg:grid-cols-[.72fr_1.28fr] gap-14 lg:gap-24">
          <div>
            <p className="eyebrow text-[#3157ff] mb-5">Experience & background</p>
            <h2 className="section-title">Learning by doing.</h2>
            <p className="mt-7 text-lg leading-relaxed muted">I&apos;m pursuing a BSc in Applied Computing (FinTech) at the Singapore Institute of Technology after completing a Diploma in Big Data and Analytics at Temasek Polytechnic.</p>
            <div className="mt-8 rounded-[24px] border-2 border-black bg-[#d9ff62] p-6 rotate-[-1deg]">
              <p className="eyebrow mb-3">Current toolkit</p>
              <div className="flex flex-wrap gap-2">{skills.map((skill) => <span key={skill} className="pill bg-white/70">{skill}</span>)}</div>
            </div>
            <div className="mt-5 p-6 rounded-[24px] border border-black/20 bg-white">
              <p className="eyebrow mb-3">Credentials</p>
              <p className="text-sm leading-relaxed muted">AWS Certified Cloud Practitioner · Google Cloud Fundamentals · NVIDIA Deep Learning · SAS Applied Data Analytics · SCI M9, M9A, HI & RES5</p>
            </div>
          </div>

          <div className="border-t-2 border-black">
            {experience.map((item, index) => (
              <article key={item.role} className="grid grid-cols-1 sm:grid-cols-[130px_1fr] gap-3 sm:gap-8 py-7 border-b border-black/20 group">
                <p className="text-xs font-bold uppercase tracking-wider muted">{item.dates}</p>
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="text-xl md:text-2xl font-extrabold tracking-[-.035em] group-hover:text-[#3157ff] transition-colors">{item.role}</h3>
                    <span className="font-black text-black/20">0{index + 1}</span>
                  </div>
                  <p className="font-bold mt-1">{item.company}</p>
                  <p className="mt-3 leading-relaxed muted">{item.detail}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
