// Site-wide details. Edit these in one place.

export const site = {
  name: "Ayisha Rima M",
  shortName: "Rima",
  role: "Data Scientist · AI/ML Engineer",
  // TODO: set this to your real domain once deployed on Vercel (used for SEO + OG tags).
  url: "https://ayisharima.vercel.app",
  description:
    "Ayisha Rima M is a Data Scientist and AI/ML Engineer building RAG systems, LLM tools, and production-minded ML pipelines. MSc Computer Science & Data Analytics, Digital University Kerala.",
  location: "Kozhikode, Kerala",
  email: "ayisharimam@gmail.com",
  linkedin: "https://www.linkedin.com/in/ayisha-rima-700000332",
  github: "https://github.com/ayisharima",
  // TODO: drop your CV at /public/resume.pdf and set this to "/resume.pdf" to show a CV button.
  resume: "",
} as const;

export const nav = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
] as const;
