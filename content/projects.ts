// All project content for the site. Add or edit projects here; layout code
// in components/ reads from this file and should not hold project copy.

export type ProjectTier = "featured" | "more";

export type ProjectImage = {
  src: string; // path under /public, e.g. "/work/quant-kings/chart.png"
  alt: string;
};

export type Project = {
  /** URL slug, used for /work/<slug> project pages. */
  slug: string;
  title: string;
  /** "featured" projects get large cards and a project page; "more" go in the compact list. */
  tier: ProjectTier;
  /** Where the work came from, e.g. "Internship project · ACRA". */
  context: string;
  /** One or two sentences on what it is and what it does. */
  summary: string;
  /** Short highlights shown as a bullet list on the card. */
  highlights: string[];
  stack: string[];
  links: {
    repo?: string;
    live?: string;
  };
  /** First image is the card picture; the rest appear on the project page. */
  images: ProjectImage[];
};

export const projects: Project[] = [
  {
    slug: "acra-ml-risk-profiling",
    title: "Machine Learning Risk Profiling",
    tier: "more",
    context: "Internship project · ACRA",
    summary:
      "An automated machine learning pipeline that detects financial risk patterns across large Singapore company datasets and surfaces indicators for operational decision-making.",
    highlights: ["Feature engineering", "Iterative model validation", "Data quality checks"],
    stack: ["Python", "Dataiku", "Machine Learning"],
    links: {},
    images: [],
  },
  {
    slug: "airline-review-sentiment",
    title: "Airline Review Sentiment Analysis",
    tier: "more",
    context: "Programming fundamentals · SIT",
    summary:
      "A classification model for analysing sentiment trends across large text datasets, evaluated with precision, recall, and F1-score to support decision-making.",
    highlights: ["Text classification", "Performance evaluation", "Trend analysis"],
    stack: ["Python", "Pandas", "NLP"],
    links: { repo: "https://github.com/StocialAbyss/Airline-Review-Sentiment-Analysis" },
    images: [],
  },
  {
    slug: "company-database-tracker",
    title: "Company Database Tracker",
    tier: "more",
    context: "Final year project · I-Magination",
    summary:
      "A Microsoft .NET application and relational SQL database for tracking company records, retrieving reports, and managing validated CRUD workflows.",
    highlights: ["Relational database", "CRUD workflows", "Input validation"],
    stack: ["C#", ".NET", "SQL"],
    links: {},
    images: [],
  },
];

export const featuredProjects = projects.filter((p) => p.tier === "featured");
export const moreProjects = projects.filter((p) => p.tier === "more");
