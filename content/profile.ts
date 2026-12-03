// Experience, education, skills and credentials for Work mode.

export type Role = {
  dates: string;
  role: string;
  company: string;
  detail?: string;
};

export const experience: Role[] = [
  {
    dates: "Sep 2026 – Present",
    role: "Student Advisor",
    company: "AIA",
  },
  {
    dates: "May – Aug 2026",
    role: "FinTech Intern",
    company: "AIA",
    detail:
      "Built an automated Google Apps Script outreach workflow, evaluated lead-generation platforms, and supported the design and AWS backend of an internal activity dashboard.",
  },
  {
    dates: "Jul 2023 – May 2025",
    role: "Combat Engineer Corporal",
    company: "41st Battalion, Singapore Armoured Regiment (41 SAR), Singapore Armed Forces",
    detail: "Supported mission-critical engineering tasks under time pressure; received a Commanding Officer's Coin (AUTC) and achieved Gold in IPPT, the army's physical fitness test.",
  },
  {
    dates: "Dec 2022 – Feb 2023",
    role: "School Attachment",
    company: "I-Magination Solutions",
    detail: "Developed C#/.NET MVC features across the software lifecycle, integrated SQL databases, and supported testing, debugging, and documentation.",
  },
  {
    dates: "Jul – Nov 2022",
    role: "Machine Learning Intern",
    company: "Accounting and Corporate Regulatory Authority (ACRA)",
    detail:
      "Translated business and compliance requirements into Python data workflows, developed financial-risk models, and validated data integrity across multiple sources.",
  },
];

export type School = { school: string; award: string; status?: string };

export const education: School[] = [
  { school: "Singapore Institute of Technology", award: "BSc Applied Computing (FinTech)", status: "In progress" },
  { school: "Temasek Polytechnic", award: "Diploma in Big Data and Analytics" },
];

export type SkillGroup = { name: string; skills: string[] };

/** Grouped to match the GitHub profile. */
export const skillGroups: SkillGroup[] = [
  { name: "Data", skills: ["Python", "SQL", "PySpark", "Spark ML", "Hadoop", "Hive", "Pandas", "R", "Power BI", "Tableau"] },
  { name: "Backend", skills: ["Java", "PostgreSQL", "MongoDB", "MySQL", "FastAPI", "PHP", "C#"] },
  { name: "Cloud", skills: ["AWS", "Docker"] },
  { name: "Tools", skills: ["Git", "Quarto", "TypeScript", "React", "Next.js", "Google Apps Script"] },
];

export const credentials: string[] = [
  "Bloomberg Market Concepts",
  "SAS Applied Data Analytics",
  "Insurance licensing exams: SCI M9, M9A, HI and RES5",
];
