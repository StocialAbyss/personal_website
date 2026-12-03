// The Work timeline: education and experience, newest first, with the
// projects built during each period. Edit dates, roles and project placement
// here; components/Timeline.tsx reads from this file.
import { getProject, type Project } from "./projects";

export type PeriodKind = "study" | "work" | "service" | "side";

export const KIND_LABEL: Record<PeriodKind, string> = {
  study: "Study",
  work: "Work",
  service: "Service",
  side: "Side project",
};

export type Period = {
  id: string;
  kind: PeriodKind;
  /** "YYYY-MM" */
  start: string;
  /** "YYYY-MM"; leave out while ongoing. */
  end?: string;
  title: string;
  org: string;
  detail?: string;
  /** Project slugs from content/projects.ts, built during this period. */
  projects?: string[];
};

const periods: Period[] = [
  {
    id: "kiasu-kash",
    kind: "side",
    start: "2026-11",
    end: "2026-11",
    title: "Side project",
    org: "Personal, outside school and work",
    projects: ["kiasu-kash"],
  },
  {
    id: "sit-year-2",
    kind: "study",
    start: "2026-09",
    title: "BSc Applied Computing (FinTech), Year 2",
    org: "Singapore Institute of Technology",
    detail: "Big data, cloud computing and database systems modules, each with a team project.",
    projects: ["quant-kings", "fraud-review-platform", "rooflens-sg"],
  },
  {
    id: "aia-advisor",
    kind: "work",
    start: "2026-09",
    title: "Student Advisor",
    org: "AIA",
  },
  {
    id: "aia-intern",
    kind: "work",
    start: "2026-05",
    end: "2026-08",
    title: "FinTech Intern",
    org: "AIA",
    detail:
      "Built an automated Google Apps Script outreach workflow, evaluated lead-generation platforms, and supported the design and AWS backend of an internal activity dashboard.",
  },
  {
    id: "sit-year-1",
    kind: "study",
    start: "2025-09",
    end: "2026-04",
    title: "BSc Applied Computing (FinTech), Year 1",
    org: "Singapore Institute of Technology",
    detail: "Programming, web systems, object-oriented design and data visualisation.",
    projects: ["inclusivespace", "breathless", "airline-review-sentiment", "hdb-resale-analysis", "mrt-route-finder"],
  },
  {
    id: "saf",
    kind: "service",
    start: "2023-07",
    end: "2025-05",
    title: "Combat Engineer Corporal",
    org: "41st Battalion, Singapore Armoured Regiment, Singapore Armed Forces",
    detail:
      "National service. Supported mission-critical engineering tasks under time pressure; received a Commanding Officer's Coin and achieved Gold in IPPT, the army's physical fitness test.",
  },
  {
    id: "i-magination",
    kind: "work",
    start: "2022-12",
    end: "2023-02",
    title: "School Attachment",
    org: "I-Magination Solutions",
    detail: "Developed C#/.NET MVC features across the software lifecycle, integrated SQL databases, and supported testing, debugging and documentation.",
    projects: ["company-database-tracker"],
  },
  {
    id: "acra",
    kind: "work",
    start: "2022-07",
    end: "2022-11",
    title: "Machine Learning Intern",
    org: "Accounting and Corporate Regulatory Authority (ACRA)",
    detail:
      "Translated business and compliance requirements into Python data workflows, developed financial-risk models, and validated data integrity across multiple sources.",
  },
  {
    id: "temasek-poly",
    kind: "study",
    start: "2020-04",
    end: "2023-04",
    title: "Diploma in Big Data and Analytics",
    org: "Temasek Polytechnic",
    detail: "Included the ACRA internship and the I-Magination attachment.",
  },
];

export type TimelineEntry = Period & { projectList: Project[] };

export const timeline: TimelineEntry[] = periods.map((p) => ({
  ...p,
  projectList: (p.projects ?? []).map((slug) => {
    const project = getProject(slug);
    if (!project) throw new Error(`Timeline period ${p.id} lists unknown project "${slug}".`);
    return project;
  }),
}));

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function month(ym: string) {
  const [y, m] = ym.split("-").map(Number);
  return { y, m, label: `${MONTHS[m - 1]} ${y}` };
}

/** "Sep 2026 – Now", "May – Aug 2026", "Nov 2026" */
export function formatRange(start: string, end?: string) {
  const a = month(start);
  if (!end) return `${a.label} – Now`;
  if (end === start) return a.label;
  const b = month(end);
  return a.y === b.y ? `${MONTHS[a.m - 1]} – ${b.label}` : `${a.label} – ${b.label}`;
}

/** Months since Jan 2000, for placing bars on the overview. */
export function monthIndex(ym: string) {
  const { y, m } = month(ym);
  return (y - 2000) * 12 + (m - 1);
}
