// ─────────────────────────────────────────────────────────────
//  Projects: edit freely. Order within each tier = display order.
//  tier "featured" → the big showcase with up/down arrows.
//  tier "more"     → the smaller "More work" card grid.
//  A button shows only when its link is a real https:// URL.
//  Projects with no buttons show `note` as a small muted label.
//  Swap the images in /public/projects/ (16:10, e.g. 1600×1000).
// ─────────────────────────────────────────────────────────────

export type Project = {
  slug: string;
  tier: "featured" | "more";
  title: string;
  category: string;
  summary: string;
  highlights?: string[]; // shown on featured projects
  tech: string[];
  image: string;
  imageAlt: string;
  links: { demo?: string; github?: string };
  badge?: string; // small label, e.g. "In progress"
  note?: string; // muted label shown in place of buttons when there are no links
};

export const projects: Project[] = [
  // ── Featured ─────────────────────────────────────────────
  {
    slug: "fininsights-rag",
    tier: "featured",
    title: "FinInsights-RAG",
    category: "GenAI · Retrieval-Augmented Generation",
    summary:
      "A RAG pipeline over SEC/NSE filings and earnings-call transcripts that backs every answer with citations you can check.",
    highlights: [
      "LlamaParse extracts the financial tables that naive PDF parsing mangles",
      "Citation-backed answers with relevance scoring on retrieved chunks",
      "Hallucination detection flags claims the sources don't support",
      "Streamlit dashboard to query and audit answers",
    ],
    tech: ["LlamaIndex", "Groq · Llama 3.3 70B", "BGE-Small embeddings", "LlamaParse", "Streamlit"],
    image: "/projects/fininsights-rag.png",
    imageAlt: "FinInsights-RAG dashboard preview",
    links: {
      demo: "https://fininsights-rag-jzdqjb3h6zy8ym9hfyehan.streamlit.app/",
      github: "https://github.com/ayisharima/FinInsights-RAG",
    },
  },
  {
    slug: "hospital-support-assistant",
    tier: "featured",
    title: "Hospital Support Assistant",
    category: "GenAI · Agentic RAG",
    summary:
      "A guardrailed agentic RAG chatbot that stays on-domain and blocks prompt injection.",
    highlights: [
      "Three guardrail checkpoints: intent classification, retrieval-confidence gating and delimited prompts",
      "Blocks prompt injection and off-domain queries",
      "93% pass rate on an adversarial test suite",
      "LangGraph agent with FAISS retrieval, served through FastAPI on Groq",
    ],
    tech: ["LangGraph", "FastAPI", "Groq", "FAISS"],
    image: "/projects/hospital-assistant.png",
    imageAlt: "Hospital Support Assistant chat and guardrail preview",
    links: { github: "https://github.com/ayisharima/-hospital-chatbot-rag" },
  },
  {
    slug: "multi-camera-reid",
    tier: "featured",
    title: "Multi-Camera Person Re-ID Layer",
    category: "Computer Vision · Internship, ThinkNeural AI",
    summary:
      "Internship R&D at ThinkNeural AI. Evaluated a CPU-only stack (pretrained YOLO11n, ByteTrack, BoT-SORT, OSNet Re-ID) and designed a custom post-processing re-identification layer combining multi-region colour histograms, posture and motion signals, cutting fragmented tracker IDs by 78–82% on test videos.",
    tech: ["YOLO11n", "ByteTrack", "BoT-SORT", "OSNet", "Re-ID"],
    image: "/projects/person-reid.png",
    imageAlt: "Multi-camera person tracking and re-identification preview",
    links: {},
    note: "Internship work · code private",
  },
  {
    slug: "heart-valve-analyst",
    tier: "featured",
    title: "AI Heart Valve Analyst",
    category: "Vision-Language · Full-stack",
    summary:
      "A vision-language system on the Gemini API, engineered so the model can only ever return valid, structured output.",
    highlights: [
      "Pydantic schemas guarantee 100% structured JSON output",
      "Stress-tested on hundreds of edge cases",
      "FastAPI backend, React frontend, Dockerized",
    ],
    tech: ["Gemini API", "FastAPI", "React", "Pydantic", "Docker"],
    image: "/projects/heart-valve-analyst.png",
    imageAlt: "AI Heart Valve Analyst interface preview",
    links: { github: "https://github.com/ayisharima/AI-Valve-Sizing-3DPrinting" },
  },

  // ── More work ────────────────────────────────────────────
  {
    slug: "cctv-stream-quality",
    tier: "more",
    title: "CCTV Stream Quality Diagnosis & Enhancement",
    category: "Computer Vision · Team project",
    summary:
      "Team project (3 members): diagnoses stream quality problems, routes each to a matching correction method, and shows original vs corrected in a dashboard.",
    tech: ["Python", "OpenCV", "Streamlit"],
    image: "/projects/cctv-quality.png",
    imageAlt: "CCTV stream quality dashboard preview",
    links: {},
    note: "Internship work · code private",
    badge: "In progress",
  },
  {
    slug: "uniform-detection",
    tier: "more",
    title: "Uniform Detection with YOLO11",
    category: "Computer Vision · Internship, ThinkNeural AI",
    summary:
      "Trained a YOLO11 detector (single class: uniform) on a 2,536-image Roboflow dataset provided by my team lead, reaching mAP50 0.99 on the validation set. Internship R&D at ThinkNeural AI.",
    tech: ["YOLO11", "Roboflow", "Colab"],
    image: "/projects/uniform-detection.png",
    imageAlt: "Uniform detection model preview",
    links: {},
    note: "Internship work · code private",
  },
  {
    slug: "aimer-dashboards",
    tier: "more",
    title: "Operations Dashboards for Aimer Business School",
    category: "Analytics · Internship",
    summary:
      "Looker Studio dashboards over Google Sheets for expert-session tracking and placement reporting, plus an Excel hiring tracker with KPI cards, used by operations staff.",
    tech: ["Looker Studio", "Excel", "Google Sheets"],
    image: "/projects/aimer-dashboards.png",
    imageAlt: "Operations dashboard preview with dummy data",
    links: {},
    note: "Internal tools · screenshots only",
  },
  {
    slug: "skin-cancer-classification",
    tier: "more",
    title: "Skin Cancer Classification",
    category: "Computer Vision · Transfer learning",
    summary: "Transfer-learning comparison for skin lesion classification: VGG16 reached 86.66% accuracy, MobileNet 82.72%.",
    tech: ["VGG16", "MobileNet", "Transfer Learning"],
    image: "/projects/skin-cancer.png",
    imageAlt: "Skin cancer classification model comparison preview",
    links: { github: "https://github.com/ayisharima/Skin-cancer-classification" },
  },
  {
    slug: "deep-rl-portfolio",
    tier: "more",
    title: "Deep RL for Portfolio Management",
    category: "Reinforcement learning",
    summary: "Benchmarked PPO, A2C and TD3 agents in a custom Gymnasium environment for portfolio allocation.",
    tech: ["PPO · A2C · TD3", "Gymnasium", "Stable-Baselines3"],
    image: "/projects/deep-rl.png",
    imageAlt: "Deep reinforcement learning portfolio preview",
    links: { github: "https://github.com/ayisharima/drl-portfolio-management-india" },
    badge: "MSc thesis",
  },
];

export const featuredProjects = projects.filter((p) => p.tier === "featured");
export const moreProjects = projects.filter((p) => p.tier === "more");
