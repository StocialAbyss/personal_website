// All project content for the site. Add or edit projects here; layout code
// in components/ reads from this file and should not hold project copy.
// Every figure below comes from the project's own README.

export type Project = {
  /** ID used by content/timeline.ts to place the project in a period. */
  slug: string;
  title: string;
  /** Where the work came from, e.g. "SIT group project · Big Data (INF2006)". */
  context: string;
  /** One line: what it achieved or does. */
  outcome: string;
  stack: string[];
  links: {
    repo?: string;
    live?: string;
  };
};

export const projects: Project[] = [
  {
    slug: "quant-kings",
    title: "Quant Kings",
    context: "SIT group project · Big Data (INF2006)",
    outcome:
      "A weekly downside-risk watchlist for 505 S&P 500 stocks, built from 13.1 GB of prices, news events and filings on AWS EMR.",
    stack: ["AWS EMR", "PySpark", "Spark ML", "Hive", "Hadoop", "HDFS"],
    links: { repo: "https://github.com/StocialAbyss/quant-kings" },
  },
  {
    slug: "fraud-review-platform",
    title: "Fraud Review Platform",
    context: "SIT team of four · Cloud Computing and Big Data (INF2006)",
    outcome:
      "Fills a fixed fraud-review budget with the riskiest transactions: 777 of 886 alerts were fraud, against 24 for the baseline. Claude investigates; a person decides.",
    stack: ["Python", "XGBoost", "FastAPI", "AWS ECS", "PostgreSQL", "Claude API"],
    links: { repo: "https://github.com/BlueberryDealer/fraud-review-platform" },
  },
  {
    slug: "rooflens-sg",
    title: "RoofLens SG",
    context: "SIT team of five · Database Systems (INF2003)",
    outcome:
      "Ranks HDB blocks by budget, priorities and commute across 988,657 resale transactions, and explains every score.",
    stack: ["PostgreSQL", "PostGIS", "MongoDB", "FastAPI", "React"],
    links: { repo: "https://github.com/BlueberryDealer/INF2003-RoofLens-SG" },
  },
  {
    slug: "inclusivespace",
    title: "InclusiveSpace",
    context: "SIT group project · Web Systems (INF1005)",
    outcome:
      "Accessibility-first room booking, with OTP login, Stripe payments and an AI assistant that only recommends rooms that are actually free.",
    stack: ["PHP", "MySQL", "JavaScript", "Bootstrap", "Stripe", "OpenAI API"],
    links: { repo: "https://github.com/StocialAbyss/inclusivespace" },
  },
  {
    slug: "breathless",
    title: "Breathless",
    context: "SIT group project · Object-Oriented Programming (INF1009)",
    outcome:
      "A 2D survival game on a custom Java engine, where quizzes on vaping laws and health effects unlock each level.",
    stack: ["Java", "libGDX", "Gradle", "Design patterns"],
    links: { repo: "https://github.com/StocialAbyss/breathless" },
  },
  {
    slug: "kiasu-kash",
    title: "KiasuKash",
    context: "Telegram bot",
    outcome: "Text Uncle what you spent: a Telegram bot that logs your spending into a Google Sheet in your own Drive.",
    stack: ["Python", "Telegram Bot API", "Google Sheets", "Vercel"],
    links: { repo: "https://github.com/StocialAbyss/kiasu-kash", live: "https://kiasukash.vercel.app" },
  },
  {
    slug: "mrt-route-finder",
    title: "MRT Route Finder",
    context: "Python app",
    outcome: "Plans Singapore MRT routes with Dijkstra's algorithm, by fastest time, fewest stops or fewest transfers.",
    stack: ["Python", "Tkinter", "NetworkX"],
    links: { repo: "https://github.com/StocialAbyss/MRT-Route-Finder" },
  },
  {
    slug: "hdb-resale-analysis",
    title: "HDB Resale Price Analysis",
    context: "SIT team project · Data Engineering and Visualisation (AAI1001)",
    outcome: "Explores how HDB resale prices spread by flat type, and how mature and non-mature estates differ.",
    stack: ["R", "Quarto", "tidyverse", "ggplot2"],
    links: { repo: "https://github.com/StocialAbyss/singapore-hdb-resale-analysis" },
  },
  {
    slug: "airline-review-sentiment",
    title: "Airline Review Sentiment",
    context: "SIT team project · Programming Fundamentals (INF1002)",
    outcome: "Scores airline reviews for sentiment and compares airlines over time, with an 84.7% F1 score on the classification.",
    stack: ["Python", "Pandas", "NLP", "Flask"],
    links: { repo: "https://github.com/StocialAbyss/Airline-Review-Sentiment-Analysis" },
  },
  {
    slug: "company-database-tracker",
    title: "Company Database Tracker",
    context: "Final year project · I-Magination",
    outcome: "A .NET application and relational SQL database for tracking company records, reports and validated CRUD workflows.",
    stack: ["C#", ".NET", "SQL"],
    links: {},
  },
];


export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
