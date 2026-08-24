"use client";

import { useInView } from "@/hooks/useInView";

const projects = [
  {
    number: "01",
    type: "Internship project · ACRA",
    title: "Machine Learning Risk Profiling",
    description: "An automated machine learning pipeline that detects financial risk patterns across large Singapore company datasets and surfaces indicators for operational decision-making.",
    outcomes: ["Feature engineering", "Iterative model validation", "Data quality checks"],
    stack: ["Python", "Dataiku", "Machine Learning"],
    color: "bg-[#3157ff] text-white",
  },
  {
    number: "02",
    type: "Programming fundamentals · SIT",
    title: "Airline Review Sentiment Analysis",
    description: "A classification model for analysing sentiment trends across large text datasets, evaluated with precision, recall, and F1-score to support decision-making.",
    outcomes: ["Text classification", "Performance evaluation", "Trend analysis"],
    stack: ["Python", "Pandas", "NLP"],
    color: "bg-[#ffb6d6] text-[#141414]",
  },
  {
    number: "03",
    type: "Final year project · I-Magination",
    title: "Company Database Tracker",
    description: "A Microsoft .NET application and relational SQL database for tracking company records, retrieving reports, and managing validated CRUD workflows.",
    outcomes: ["Relational database", "CRUD workflows", "Input validation"],
    stack: ["C#", ".NET", "SQL"],
    color: "bg-[#d9ff62] text-[#141414]",
  },
];

function ProjectCard({ project, index }: { project: typeof projects[number]; index: number }) {
  const [ref, visible] = useInView(0.08);
  return (
    <article ref={ref as React.RefObject<HTMLElement>} className={`rounded-[28px] border-2 border-black overflow-hidden transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`} style={{ transitionDelay: `${index * 90}ms` }}>
      <div className={`${project.color} p-6 md:p-8 min-h-[235px] flex flex-col justify-between`}>
        <div className="flex justify-between items-start gap-6">
          <span className="eyebrow">{project.type}</span>
          <span className="font-black text-3xl tracking-[-.08em]">{project.number}</span>
        </div>
        <h3 className="text-3xl md:text-4xl font-extrabold leading-[.95] tracking-[-.05em] max-w-md">{project.title}</h3>
      </div>
      <div className="bg-white text-[#141414] p-6 md:p-8">
        <p className="leading-relaxed muted min-h-[96px]">{project.description}</p>
        <ul className="mt-6 space-y-2 border-t border-black/15 pt-5">
          {project.outcomes.map((item) => <li key={item} className="flex items-center gap-3 text-sm font-semibold"><span className="text-[#3157ff]">●</span>{item}</li>)}
        </ul>
        <div className="mt-6 flex flex-wrap gap-2">{project.stack.map((item) => <span className="pill" key={item}>{item}</span>)}</div>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="section bg-[#141414] text-white">
      <div className="shell">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_360px] gap-8 items-end mb-14">
          <div>
            <p className="eyebrow text-[#d9ff62] mb-5">Featured work</p>
            <h2 className="section-title">Things I&apos;ve built.</h2>
          </div>
          <p className="text-white/65 leading-relaxed">Selected projects across risk analytics, natural language processing, and application development.</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">{projects.map((project, index) => <ProjectCard key={project.number} project={project} index={index} />)}</div>
      </div>
    </section>
  );
}
