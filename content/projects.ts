// All project content for the site. Add or edit projects here; layout code
// in components/ reads from this file and should not hold project copy.
// Every figure below comes from the project's own README.

export type ProjectTier = "featured" | "more";

export type ProjectImage = {
  src: string; // path under /public
  alt: string;
  width: number;
  height: number;
  /** "contain" for charts and diagrams (never cropped), "cover" for screenshots. */
  fit: "cover" | "contain";
};

export type Project = {
  /** URL slug; featured projects get a page at /work/<slug>. */
  slug: string;
  title: string;
  /** "featured": large card + project page. "more": the collapsible grid. */
  tier: ProjectTier;
  /** Where the work came from, e.g. "INF2006 Big Data · SIT group project". */
  context: string;
  /** One line: what it achieved or does. Shown on the card. */
  outcome: string;
  /** Featured only: the problem, for the project page. */
  problem?: string;
  /** Featured only: what was built, for the project page. */
  built?: string[];
  stack: string[];
  links: {
    repo?: string;
    live?: string;
  };
  /** First image is the card picture; featured pages show them all. */
  images: ProjectImage[];
};

export const projects: Project[] = [
  {
    slug: "quant-kings",
    title: "Quant Kings",
    tier: "featured",
    context: "SIT group project · Big Data (INF2006)",
    outcome:
      "A weekly downside-risk watchlist for 505 S&P 500 stocks, built from 13.1 GB of prices, news events and filings on AWS EMR.",
    problem:
      "A risk team covering about 500 large US stocks can review only a few dozen a week. Which stocks are most likely to fall sharply soon, so analysts spend their review time where it matters most?",
    built: [
      "Staged 1,045 files (13.1 GB of prices, GDELT news events, SEC filings and Wikinews history) from S3 into HDFS, checking every file against its hash.",
      "Parsed GDELT with Hadoop Streaming, built rolling event features in Hive on Tez, and built price features, weekly labels and chronological splits in PySpark.",
      "Compared Spark ML models under pre-registered rules, with leakage controls checked in every run. The simplest model, on volatility alone, won every comparison.",
      "Reported the result straight: in 2017 the watchlist scored 0.313 mean weekly average precision against 0.209 for chance, but a stock's own drop history scored 0.339.",
    ],
    stack: ["AWS EMR", "PySpark", "Spark ML", "Hive", "Hadoop", "HDFS"],
    links: { repo: "https://github.com/StocialAbyss/quant-kings" },
    images: [
      { src: "/work/quant-kings/model-vs-baseline.webp", alt: "Chart comparing the model's weekly average precision with the drop-history baseline from 2014 to 2017", width: 1344, height: 636, fit: "contain" },
      { src: "/work/quant-kings/pipeline.webp", alt: "End-to-end data flow from S3 through HDFS, Hadoop Streaming, Hive and PySpark to Spark ML", width: 1344, height: 1314, fit: "contain" },
      { src: "/work/quant-kings/reliability.webp", alt: "Watchlist precision by quarter and volatility tercile against the baseline", width: 1600, height: 1017, fit: "contain" },
    ],
  },
  {
    slug: "fraud-review-platform",
    title: "Fraud Review Platform",
    tier: "featured",
    context: "SIT team of four · Cloud Computing and Big Data (INF2006)",
    outcome:
      "Fills a fixed fraud-review budget with the riskiest transactions: 777 of 886 alerts were fraud, against 24 for the baseline. Claude investigates; a person decides.",
    problem:
      "Card-not-present fraud is rare, about 3.5% of transactions in this data, so a fraud team cannot review everything and raw accuracy says little. Analysts need a short ranked queue of the likeliest fraud, the evidence behind each case, and a place to record their decisions.",
    built: [
      "A gradient-boosted (XGBoost) model trained on real anonymised payment data, read once on 88,581 held-out transactions: average precision 0.533, fifteen times the 0.035 baseline.",
      "A review budget of 886 alerts that caught 777 labelled frauds (87.7% precision), against 24 for the baseline.",
      "A FastAPI analyst workspace on AWS ECS Fargate behind a load balancer, with Cognito sign-in, PostgreSQL in a private subnet, scaling from two to four tasks, and six CloudWatch alarms.",
      "A worker that asks Claude for a cited evidence summary on high-risk cases, shown only if every cited value matches the evidence. The model advises; a person decides.",
    ],
    stack: ["Python", "XGBoost", "FastAPI", "AWS ECS", "PostgreSQL", "Claude API"],
    links: { repo: "https://github.com/BlueberryDealer/fraud-review-platform" },
    images: [
      { src: "/work/fraud-review-platform/architecture.webp", alt: "AWS deployment architecture of the fraud review platform", width: 1600, height: 1184, fit: "contain" },
    ],
  },
  {
    slug: "rooflens-sg",
    title: "RoofLens SG",
    tier: "featured",
    context: "SIT team of five · Database Systems (INF2003)",
    outcome:
      "Ranks HDB blocks by budget, priorities and commute across 988,657 resale transactions, and explains every score.",
    problem:
      "HDB resale buyers weigh price, location, amenities and commute all at once, across decades of past sales. RoofLens turns that into a ranked shortlist that shows why each block scored as it did.",
    built: [
      "A normalised (BCNF) PostgreSQL and PostGIS schema with sales partitioned by year, row-level security, materialised views and an OLAP cube.",
      "MongoDB read models for building profiles, reviews with multi-document transactions, geospatial amenities and time-series search events.",
      "JevAI: buyers describe what they want in one sentence, AI turns it into search filters, and the database does the ranking.",
      "A FastAPI backend and React website, backed by over 250 tests, backups and point-in-time recovery drills.",
    ],
    stack: ["PostgreSQL", "PostGIS", "MongoDB", "FastAPI", "React"],
    links: { repo: "https://github.com/BlueberryDealer/INF2003-RoofLens-SG" },
    images: [
      { src: "/work/rooflens-sg/architecture.webp", alt: "RoofLens system architecture: React client, FastAPI server, PostgreSQL with PostGIS and MongoDB", width: 1600, height: 1023, fit: "contain" },
      { src: "/work/rooflens-sg/data-layers.webp", alt: "Data layers from open data through bronze, silver and gold tables to the MongoDB read model", width: 1600, height: 347, fit: "contain" },
      { src: "/work/rooflens-sg/olap-cube.webp", alt: "Chart comparing OLAP cube query times with live GROUP BY queries for six drill-down questions", width: 1506, height: 896, fit: "contain" },
    ],
  },
  {
    slug: "inclusivespace",
    title: "InclusiveSpace",
    tier: "featured",
    context: "SIT group project · Web Systems (INF1005)",
    outcome:
      "Accessibility-first room booking, with OTP login, Stripe payments and an AI assistant that only recommends rooms that are actually free.",
    problem:
      "Finding a room that suits a wheelchair user, someone who needs a quiet space or a braille reader is hard, and booking sites rarely adapt to the person using them.",
    built: [
      "Two-step login with emailed one-time passwords, and live slot availability that holds a booking for 10 minutes to prevent double-booking at checkout.",
      "Stripe Checkout, confirmation emails, and a calendar dashboard of upcoming, past, pending and cancelled bookings.",
      "Saved accessibility profiles (contrast, font scale, cursor size, screen-reader pace) that follow the user across sessions and devices.",
      "An AI assistant that reads live room and booking data, so every room it suggests is free at the time asked.",
    ],
    stack: ["PHP", "MySQL", "JavaScript", "Bootstrap", "Stripe", "OpenAI API"],
    links: { repo: "https://github.com/StocialAbyss/inclusivespace" },
    images: [
      { src: "/work/inclusivespace/landing.webp", alt: "InclusiveSpace landing page: accessible room booking with a cleaner, smarter experience", width: 1400, height: 743, fit: "contain" },
      { src: "/work/inclusivespace/room-search.webp", alt: "Room search with filters for capacity, accessibility equipment and availability", width: 1400, height: 1010, fit: "cover" },
      { src: "/work/inclusivespace/assistant.webp", alt: "The AI assistant recommending an available accessible meeting room", width: 689, height: 1137, fit: "contain" },
    ],
  },
  {
    slug: "breathless",
    title: "Breathless",
    tier: "more",
    context: "SIT group project · Object-Oriented Programming (INF1009)",
    outcome:
      "A 2D survival game on a custom Java engine, where quizzes on vaping laws and health effects unlock each level.",
    problem:
      "How do you teach students about smoking, vaping and K-pods without a lecture? Make them dodge it across a school canteen, then quiz them on it before they can go further.",
    built: [
      "A reusable, game-agnostic engine over libGDX, with scene, entity, movement, collision, input and audio managers.",
      "Factory and Registry for enemy types, Observer for collisions, and Strategy for movement and screen-edge behaviour.",
      "Component-based entities instead of deep inheritance, so new enemies need no changes to the spawning code.",
      "Quiz checkpoints from a pool of 25 questions, a second-life quiz, rebindable keys and a persistent leaderboard.",
    ],
    stack: ["Java", "libGDX", "Gradle", "Design patterns"],
    links: { repo: "https://github.com/StocialAbyss/breathless" },
    images: [
      { src: "/work/breathless/main-menu.webp", alt: "Breathless main menu: dodge the smokers and vapers", width: 1280, height: 750, fit: "cover" },
      { src: "/work/breathless/gameplay.webp", alt: "Gameplay in a school canteen, with the timer, difficulty and health bar", width: 988, height: 586, fit: "cover" },
      { src: "/work/breathless/quiz.webp", alt: "A checkpoint quiz question about lung disease linked to vaping", width: 908, height: 556, fit: "cover" },
    ],
  },
  {
    slug: "kiasu-kash",
    title: "KiasuKash",
    tier: "more",
    context: "Telegram bot",
    outcome: "Text Uncle what you spent: a Telegram bot that logs your spending into a Google Sheet in your own Drive.",
    stack: ["Python", "Telegram Bot API", "Google Sheets", "Vercel"],
    links: { repo: "https://github.com/StocialAbyss/kiasu-kash", live: "https://kiasukash.vercel.app" },
    images: [
      { src: "/work/kiasu-kash/logo.webp", alt: "KiasuKash logo: a cartoon uncle holding a coin", width: 512, height: 512, fit: "contain" },
    ],
  },
  {
    slug: "mrt-route-finder",
    title: "MRT Route Finder",
    tier: "more",
    context: "Python app",
    outcome: "Plans Singapore MRT routes with Dijkstra's algorithm, by fastest time, fewest stops or fewest transfers.",
    stack: ["Python", "Tkinter", "NetworkX"],
    links: { repo: "https://github.com/StocialAbyss/MRT-Route-Finder" },
    images: [
      { src: "/work/mrt-route-finder/route-finder.webp", alt: "The MRT Route Finder desktop app", width: 1600, height: 1146, fit: "cover" },
    ],
  },
  {
    slug: "hdb-resale-analysis",
    title: "HDB Resale Price Analysis",
    tier: "more",
    context: "SIT team project · Data Engineering and Visualisation (AAI1001)",
    outcome: "Explores how HDB resale prices spread by flat type, and how mature and non-mature estates differ.",
    stack: ["R", "Quarto", "tidyverse", "ggplot2"],
    links: { repo: "https://github.com/StocialAbyss/singapore-hdb-resale-analysis" },
    images: [
      { src: "/work/hdb-resale-analysis/workflow.webp", alt: "Project workflow from resale transactions through cleaning, joining and aggregation to visualisation", width: 1113, height: 164, fit: "contain" },
    ],
  },
  {
    slug: "airline-review-sentiment",
    title: "Airline Review Sentiment",
    tier: "more",
    context: "SIT team project · Programming Fundamentals (INF1002)",
    outcome: "Scores airline reviews for sentiment and compares airlines over time, with an 84.7% F1 score on the classification.",
    stack: ["Python", "Pandas", "NLP", "Flask"],
    links: { repo: "https://github.com/StocialAbyss/Airline-Review-Sentiment-Analysis" },
    images: [
      { src: "/work/airline-review-sentiment/ranking-vs-sentiment.webp", alt: "Bar chart comparing official airline rankings with sentiment-derived rankings", width: 1600, height: 873, fit: "contain" },
    ],
  },
  {
    slug: "company-database-tracker",
    title: "Company Database Tracker",
    tier: "more",
    context: "Final year project · I-Magination",
    outcome: "A .NET application and relational SQL database for tracking company records, reports and validated CRUD workflows.",
    stack: ["C#", ".NET", "SQL"],
    links: {},
    images: [],
  },
];

export const featuredProjects = projects.filter((p) => p.tier === "featured");
export const moreProjects = projects.filter((p) => p.tier === "more");

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
