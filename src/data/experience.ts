// Experience, education and certifications.
// Optional fields left empty are simply not rendered.

export type Role = {
  role: string;
  org: string;
  mode?: string;
  period?: string;
  summary?: string;
  points: string[];
  tags?: string[];
};

export const experience: Role[] = [
  {
    role: "AI/ML Intern",
    org: "ThinkNeural AI",
    mode: "Kochi · Hybrid",
    period: "Jul 2026 – Present",
    points: [
      "Evaluated the detection and tracking stack for the multi-camera CCTV person-tracking system behind Sakshi.ai",
      "Designed a custom re-identification layer that cut fragmented tracker IDs by 78–82%",
      "Annotate and quality-check the CCTV datasets used to train detection models",
    ],
    tags: ["Computer Vision", "Multi-Object Tracking", "Person Re-ID", "YOLO"],
  },
  {
    role: "Academic Intern",
    org: "Aimer Business School",
    period: "Jul 2026 – Sep 2026",
    points: [
      "Built Looker Studio dashboards over Google Sheets for expert-session tracking and placement reporting",
      "Built an Excel hiring tracker with KPI cards, used by operations staff",
    ],
    tags: ["Looker Studio", "Excel", "Google Sheets"],
  },
];

export type Degree = {
  degree: string;
  school: string;
  period?: string;
  grade?: string;
  note?: string;
};

export const education: Degree[] = [
  {
    degree: "MSc Computer Science & Data Analytics",
    school: "Digital University Kerala (IITM-K)",
    period: "2024 – 2026",
    grade: "CGPA 8.51",
    note: "Thesis: Deep Reinforcement Learning for Portfolio Management (PPO, A2C, TD3).",
  },
  {
    degree: "BSc Physics",
    school: "Farook College, Calicut University",
    period: "2021 – 2024",
  },
];

export type Cert = {
  title: string;
  issuer: string;
  url?: string; // optional credential URL; when set, the row becomes a link
};

export const certifications: Cert[] = [
  { title: "Cloud Launchpad: Data Analytics", issuer: "Google Cloud" },
  { title: "Cloud Launchpad: Computing Foundations", issuer: "Google Cloud" },
  { title: "GenAI Simulation", issuer: "Tata" },
  { title: "Analytics Simulation", issuer: "Deloitte" },
  { title: "Git & GitHub", issuer: "Google" },
];
