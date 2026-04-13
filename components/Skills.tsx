"use client";

import { useInView } from "@/hooks/useInView";

const skillGroups = [
  {
    category: "Programming",
    icon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
      </svg>
    ),
    skills: ["Python", "C# / .NET", "Java", "SQL"],
  },
  {
    category: "Cloud",
    icon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15a4.5 4.5 0 004.5 4.5H18a3.75 3.75 0 001.332-7.257 3 3 0 00-3.758-3.848 5.25 5.25 0 00-10.233 2.33A4.502 4.502 0 002.25 15z" />
      </svg>
    ),
    skills: ["AWS", "Google Cloud", "Dataiku"],
  },
  {
    category: "Data & Analytics",
    icon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
      </svg>
    ),
    skills: ["Power BI", "Tableau", "Data Cleaning", "ML Pipelines"],
  },
  {
    category: "ML / AI",
    icon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
      </svg>
    ),
    skills: ["NLP", "Deep Learning", "Feature Engineering", "Model Validation"],
  },
];

const certifications = [
  "AWS Certified Cloud Practitioner",
  "Google Cloud Fundamentals",
  "NVIDIA Deep Learning",
  "SAS Applied Data Analytics",
  "SAS Data Literacy Essentials",
];

export default function Skills() {
  const [headerRef, headerInView] = useInView();
  const [cardsRef, cardsInView] = useInView(0.05);
  const [certsRef, certsInView] = useInView();

  return (
    <section id="skills" className="py-24 md:py-32 border-b border-border bg-paper">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <div
          ref={headerRef as React.RefObject<HTMLDivElement>}
          className={`mb-16 transition-all duration-700 ease-out ${
            headerInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <p className="text-xs font-dm tracking-[0.2em] uppercase text-subtle mb-4">
            Capabilities
          </p>
          <h2
            className="font-playfair text-4xl md:text-5xl font-semibold text-ink"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Skills
          </h2>
        </div>

        {/* Skill Groups Grid */}
        <div
          ref={cardsRef as React.RefObject<HTMLDivElement>}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12"
        >
          {skillGroups.map((group, i) => (
            <div
              key={group.category}
              className={`bg-muted border border-border p-6 space-y-4 hover:border-clay/60 hover:shadow-sm transition-all duration-500 group ${
                cardsInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <div className="flex items-center gap-2.5 text-subtle group-hover:text-clay transition-colors duration-300">
                {group.icon}
                <span className="text-xs font-dm tracking-[0.15em] uppercase">
                  {group.category}
                </span>
              </div>
              <ul className="space-y-2.5">
                {group.skills.map((skill) => (
                  <li key={skill} className="flex items-center gap-2">
                    <span className="w-1 h-1 bg-clay flex-shrink-0" />
                    <span className="text-sm font-dm text-ink">{skill}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Certifications */}
        <div
          ref={certsRef as React.RefObject<HTMLDivElement>}
          className={`transition-all duration-700 ease-out ${
            certsInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <p className="text-xs font-dm tracking-[0.15em] uppercase text-subtle mb-4">
            Certifications
          </p>
          <div className="flex flex-wrap gap-2.5">
            {certifications.map((cert, i) => (
              <span
                key={cert}
                className={`px-4 py-2 text-xs font-dm border border-border bg-muted text-ink hover:border-clay hover:text-clay hover:bg-clay/5 transition-all duration-300 cursor-default ${
                  certsInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                }`}
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                {cert}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
