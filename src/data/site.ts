// Site-wide details. Edit these in one place.

// Public address used for SEO, the sitemap and link previews. Order of preference:
// NEXT_PUBLIC_SITE_URL (set it for a custom domain), then the production domain
// Vercel provides at build time, then the default below.
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "https://ayisharima.vercel.app");

export const site = {
  name: "Ayisha Rima M",
  shortName: "Rima",
  role: "AI Engineer · GenAI & Computer Vision",
  tagline: "I build GenAI and vision systems that hold up outside a notebook.",
  availability: "Open to roles: remote / hybrid / on-site, open to relocate.",
  url: siteUrl.replace(/\/$/, ""),
  description:
    "Ayisha Rima M is an AI Engineer working on GenAI and computer vision: guardrailed RAG and agent systems, structured LLM outputs, and multi-camera person tracking. MSc Computer Science & Data Analytics, Digital University Kerala.",
  location: "Kozhikode, Kerala",
  email: "ayisharimam@gmail.com",
  linkedin: "https://www.linkedin.com/in/ayisha-rima-700000332",
  github: "https://github.com/ayisharima",
  // Optional: path to a CV in /public (e.g. "/resume.pdf"). Empty hides the CV button.
  resume: "",
} as const;

// The small "Now / Education / Based in" facts under the hero buttons.
export const heroFacts = [
  { label: "Now", value: "AI/ML Intern, ThinkNeural AI" },
  { label: "Education", value: "MSc CS & Data Analytics" },
  { label: "Based in", value: site.location, icon: "pin" },
] as const;

// Words in the scrolling strip at the bottom of the hero.
export const ticker = [
  "Generative AI",
  "Retrieval-Augmented Generation",
  "LangGraph Agents",
  "Computer Vision",
  "Multi-Object Tracking",
  "Person Re-ID",
  "YOLO",
  "FastAPI",
  "Google Cloud",
];

export const nav = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
] as const;
