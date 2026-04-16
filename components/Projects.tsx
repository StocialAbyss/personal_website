
"use client";

import { useInView } from "@/hooks/useInView";

/* ─────────────────────────────────────────────
   Project data — add new entries here to extend
   ───────────────────────────────────────────── */
const featuredProject = {
  context:     "Internship",
  org:         "ACRA",
  period:      "Jul – Nov 2022",
  title:       "ML Risk Profiling on Singapore Companies",
  description: `Built an end-to-end risk intelligence pipeline during my industry attachment at the Accounting and Corporate Regulatory Authority (ACRA). Automated OCR extraction of financial statements using Tesseract, engineered risk features from company registration data, and deployed an interactive Dash Plotly dashboard within Dataiku DSS for analysts to explore model outputs.`,
  tech: ["Python", "Dataiku DSS", "Dash Plotly", "Tesseract OCR", "Feature Engineering"],
};

type Highlight =
  | { type: "metrics"; items: { label: string; value: string }[] }
  | { type: "bullets"; items: string[] };

type ContextKind = "internship" | "attachment" | "academic";

interface Project {
  context:     ContextKind;
  org:         string;
  period:      string;
  title:       string;
  description: string;
  tech:        string[];
  highlight?:  Highlight;
}

const projects: Project[] = [
  {
    context:     "attachment",
    org:         "I-Magination Solutions",
    period:      "Dec 2022 – Feb 2023",
    title:       "Utilization Metrics Monitoring Dashboard",
    description: `Full-stack .NET MVC dashboard for monitoring DWB software client metrics. Features interactive line graphs, storage utilization tracking, and ML-powered forecasting via Microsoft.ML ForecastBySSA to help clients plan capacity.`,
    tech: ["C#", ".NET MVC", "SQL Server", "Apache ECharts", "ML.NET"],
  },
  {
    context:     "academic",
    org:         "SIT · INF1002",
    period:      "Oct 2025",
    title:       "Airlines Sentiment Analysis System",
    description: `NLP pipeline that scrapes Skytrax airline reviews, scores sentiment using the AFINN lexicon, and detects peak sentiment windows with Kadane's algorithm. Served via a Flask web interface.`,
    tech: ["Python", "Flask", "BeautifulSoup", "NLTK", "AFINN"],
    highlight: {
      type: "metrics",
      items: [
        { label: "Accuracy",  value: "80.4%" },
        { label: "Precision", value: "77.7%" },
        { label: "Recall",    value: "93.1%" },
        { label: "F1-Score",  value: "84.7%" },
      ],
    },
  },
  {
    context:     "academic",
    org:         "SIT · INF1002",
    period:      "Nov 2025",
    title:       "Class Management System",
    description: `Command-line CRUD application written in C for managing students, courses, and enrolments. Implements role-based access control, dynamic memory allocation, persistent file I/O, and cross-platform compatibility.`,
    tech: ["C", "File I/O", "Dynamic Memory", "qsort"],
    highlight: {
      type: "bullets",
      items: ["Role-based access control", "Dynamic memory management", "Persistent file I/O"],
    },
  },
];

/* ─────────────────────────────────────────────
   Helpers
   ───────────────────────────────────────────── */
const contextStyle: Record<ContextKind, string> = {
  internship: "border-clay/40 bg-clay/10 text-ink",
  attachment: "border-clay/30 bg-clay/8  text-ink",
  academic:   "border-border bg-muted   text-subtle",
};

const contextLabel: Record<ContextKind, string> = {
  internship: "Internship",
  attachment: "Attachment",
  academic:   "Academic",
};

const TechBadge = ({ tech }: { tech: string }) => (
  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-dm border border-border text-subtle bg-paper hover:border-clay hover:text-clay transition-colors duration-200">
    <span className="w-1 h-1 rounded-full bg-clay/40 flex-shrink-0" />
    {tech}
  </span>
);

const ProjectHighlight = ({ highlight }: { highlight: Highlight }) => {
  if (highlight.type === "metrics") {
    return (
      <div className="grid grid-cols-2 gap-x-6 gap-y-2 pt-3 border-t border-border">
        {highlight.items.map((m) => (
          <div key={m.label} className="flex justify-between items-center">
            <span className="text-xs font-dm text-subtle">{m.label}</span>
            <span className="text-xs font-dm font-semibold text-ink">{m.value}</span>
          </div>
        ))}
      </div>
    );
  }
  return (
    <div className="flex flex-col gap-1.5 pt-3 border-t border-border">
      {highlight.items.map((feat) => (
        <div key={feat} className="flex items-center gap-2.5">
          <div className="w-1 h-1 rounded-full bg-clay/50 flex-shrink-0" />
          <span className="text-xs font-dm text-subtle">{feat}</span>
        </div>
      ))}
    </div>
  );
};

function ProjectCard({
  project,
  index,
  delay = 0,
}: {
  project: Project;
  index: number;
  delay?: number;
}) {
  const [ref, inView] = useInView();
  const num = String(index + 2).padStart(2, "0"); // featured is 01, grid starts at 02

  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      className={`relative border border-border bg-paper hover:border-clay/40 hover:-translate-y-1.5 group flex flex-col overflow-hidden ${
        inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
      style={{
        transition: `opacity 0.7s ease ${delay}ms, transform 0.5s ease ${delay}ms, border-color 0.3s ease`,
      }}
    >
      {/* Faded index number — decorative */}
      <span
        className="absolute top-4 right-5 font-playfair font-semibold text-ink/[0.04] select-none pointer-events-none leading-none"
        style={{ fontSize: "5rem", fontFamily: "var(--font-playfair)" }}
        aria-hidden
      >
        {num}
      </span>

      <div className="p-5 md:p-7 flex flex-col flex-1 space-y-5 relative z-10">
        {/* Meta row */}
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`text-xs font-dm tracking-wide px-2 py-0.5 border ${contextStyle[project.context]}`}
          >
            {contextLabel[project.context]}
          </span>
          <span className="text-xs font-dm text-subtle font-medium">{project.org}</span>
          <span className="text-xs font-dm text-subtle">·</span>
          <span className="text-xs font-dm text-subtle">{project.period}</span>
        </div>

        {/* Title + description */}
        <div className="flex-1 space-y-3">
          <h3
            className="font-playfair text-lg font-semibold text-ink leading-snug group-hover:text-clay transition-colors duration-300"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            {project.title}
          </h3>
          <p className="text-sm font-dm text-subtle leading-relaxed">
            {project.description}
          </p>
        </div>

        {project.highlight && <ProjectHighlight highlight={project.highlight} />}

        {/* Tech badges */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {project.tech.map((t) => (
            <TechBadge key={t} tech={t} />
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   Page section
   ───────────────────────────────────────────── */
export default function Projects() {
  const [headerRef, headerInView] = useInView();
  const [featuredRef, featuredInView] = useInView();
  const [dividerRef, dividerInView] = useInView();

  return (
    <section id="projects" className="py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">

        {/* Section Header */}
        <div
          ref={headerRef as React.RefObject<HTMLDivElement>}
          className={`mb-16 transition-all duration-700 ease-out ${
            headerInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <p className="text-xs font-dm tracking-[0.2em] uppercase text-subtle mb-4">
            Selected Work
          </p>
          <h2
            className="font-playfair text-4xl md:text-5xl font-semibold text-ink"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Projects
          </h2>
        </div>

        <div className="space-y-8">

          {/* ── Featured Card ── */}
          <div
            ref={featuredRef as React.RefObject<HTMLDivElement>}
            className={`relative border border-border border-l-[3px] border-l-clay bg-paper overflow-hidden group ${
              featuredInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
            style={{ transition: "opacity 0.7s ease, transform 0.7s ease" }}
          >
            {/* Large decorative number */}
            <span
              className="absolute top-6 right-8 font-playfair font-semibold text-ink/[0.04] select-none pointer-events-none leading-none"
              style={{ fontSize: "8rem", fontFamily: "var(--font-playfair)" }}
              aria-hidden
            >
              01
            </span>

            <div className="p-5 sm:p-8 md:p-10 relative z-10">
              {/* Meta */}
              <div className="flex flex-wrap items-center gap-2 mb-6">
                <span className={`text-xs font-dm tracking-wide px-2 py-0.5 border ${contextStyle["internship"]}`}>
                  Internship
                </span>
                <span className="text-xs font-dm text-subtle font-medium">ACRA</span>
                <span className="text-xs font-dm text-subtle">·</span>
                <span className="text-xs font-dm text-subtle">{featuredProject.period}</span>
              </div>

              <div className="grid md:grid-cols-[1fr_280px] gap-8 md:gap-12 items-start">
                {/* Left */}
                <div className="space-y-4">
                  <h3
                    className="font-playfair text-2xl md:text-3xl font-semibold text-ink leading-tight group-hover:text-clay transition-colors duration-300"
                    style={{ fontFamily: "var(--font-playfair)" }}
                  >
                    {featuredProject.title}
                  </h3>
                  <p className="text-sm font-dm text-subtle leading-relaxed">
                    {featuredProject.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {featuredProject.tech.map((t) => (
                      <TechBadge key={t} tech={t} />
                    ))}
                  </div>
                </div>

                {/* Right — context block */}
                <div className="border border-border bg-muted p-6 space-y-4 self-start">
                  <p className="text-xs font-dm tracking-[0.15em] uppercase text-subtle">
                    Context
                  </p>
                  <div className="space-y-3">
                    {[
                      { label: "Organisation", value: "ACRA" },
                      { label: "Role",         value: "SIP Intern" },
                      { label: "Duration",     value: "5 months" },
                      { label: "Stack",        value: "Python · Dataiku" },
                    ].map((row) => (
                      <div key={row.label} className="flex flex-col gap-0.5">
                        <span className="text-xs font-dm text-subtle uppercase tracking-wider">
                          {row.label}
                        </span>
                        <span className="text-xs font-dm text-ink font-medium">{row.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ── Divider ── */}
          <div
            ref={dividerRef as React.RefObject<HTMLDivElement>}
            className={`flex items-center gap-4 transition-all duration-700 ease-out ${
              dividerInView ? "opacity-100" : "opacity-0"
            }`}
          >
            <div className="flex-1 h-px bg-border" />
            <span className="text-xs font-dm tracking-[0.18em] uppercase text-subtle">
              More Projects
            </span>
            <div className="flex-1 h-px bg-border" />
          </div>

          {/* ── Grid cards ── */}
          <div className="grid md:grid-cols-3 gap-5">
            {projects.map((project, i) => (
              <ProjectCard key={project.title} project={project} index={i} delay={i * 60} />
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
