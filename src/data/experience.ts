// Experience, education and certifications.
// Fields left empty ("" or []) are simply not rendered, so fill them in when ready.

export type Role = {
  role: string;
  org: string;
  mode?: string;
  period?: string; // TODO: e.g. "Jun 2025 – Present"
  summary: string;
  points: string[]; // TODO: 2–4 concrete wins, ideally with numbers
  tags?: string[];
};

export const experience: Role[] = [
  {
    role: "Data Science / ML Intern",
    org: "ThinkNeural AI",
    mode: "Hybrid",
    period: "",
    summary: "Working on applied data science and machine-learning problems as part of the ThinkNeural AI team.",
    points: [],
    tags: ["Machine Learning", "Data Science", "Python"],
  },
];

export const education = {
  degree: "MSc Computer Science & Data Analytics",
  school: "Digital University Kerala (IIITM-K)",
  period: "", // TODO: e.g. "2023 – 2025"
  note: "Thesis: Deep Reinforcement Learning for Portfolio Management (PPO, A2C, TD3).",
};

export type Cert = {
  title: string;
  issuer: string;
  count?: number;
  url?: string; // TODO: paste credential URLs to make each row clickable
};

export const certifications: Cert[] = [
  { title: "Google Cloud Launchpad", issuer: "Google Cloud", count: 2, url: "" },
  { title: "GenAI Data Analytics", issuer: "Tata", url: "" },
  { title: "Data Analytics", issuer: "Deloitte", url: "" },
  { title: "Git & GitHub", issuer: "Google", url: "" },
];
