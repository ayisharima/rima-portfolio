// About section copy and stat chips.
// In paragraphs, wrap words in **double asterisks** to highlight them.
// A stat value that is a plain number (e.g. "93%") counts up on scroll; others show as-is.

export const aboutTitle = { lead: "I like AI that can", accent: "show its work." };

export const aboutParagraphs = [
  "Hi, I'm **Rima**. I'm an AI engineer who cares about what happens after the demo: a RAG system that cites the exact filing a number came from, a chatbot that refuses prompt injection, an API that only ever returns **valid JSON**.",
  "My work spans **GenAI** (RAG, LangGraph agents, structured LLM outputs) and **computer vision** (detection, multi-object tracking, person re-identification). I hold an MSc in Computer Science & Data Analytics from **Digital University Kerala (IITM-K)**, after a BSc in Physics.",
  "Right now I'm an **AI/ML Intern at ThinkNeural AI** in Kochi, working on multi-camera CCTV person tracking. I'm open to remote, hybrid or on-site roles, and happy to relocate.",
];

export type Stat = { value: string; label: string; note: string };

export const stats: Stat[] = [
  { value: "93%", label: "Adversarial test pass rate", note: "Hospital Support Assistant" },
  { value: "78–82%", label: "Fewer fragmented tracker IDs", note: "Person re-ID · ThinkNeural AI" },
  { value: "100%", label: "Structured JSON output", note: "AI Heart Valve Analyst" },
  { value: "GCP", label: "Google Cloud certified", note: "Cloud Launchpad ×2" },
];
