// ─────────────────────────────────────────────────────────────
//  Projects: edit freely. Order = display order (featured first).
//  `compact: true` renders as a smaller card after the showcase.
//  Replace `#` links with real URLs and swap the images in
//  /public/projects/ (any 16:10 image works best, e.g. 1600×1000).
// ─────────────────────────────────────────────────────────────

export type Project = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  highlights: string[];
  tech: string[];
  image: string;
  imageAlt: string;
  links: { demo?: string; github?: string };
  featured?: boolean;
  compact?: boolean;
};

export const projects: Project[] = [
  {
    slug: "fininsights-rag",
    title: "FinInsights-RAG",
    category: "GenAI · Retrieval-Augmented Generation",
    summary:
      "A RAG system that answers questions over SEC/NSE filings and earnings-call transcripts, and backs every answer with citations you can check.",
    highlights: [
      "LlamaParse extracts financial tables that naive PDF parsing mangles",
      "Citation-backed answers with relevance scoring on retrieved chunks",
      "Hallucination detection flags claims the sources don't support",
      "Streamlit dashboard for analysts to query and audit answers",
    ],
    tech: ["LlamaIndex", "Groq · Llama 3.3 70B", "BGE-Small embeddings", "LlamaParse", "Streamlit", "Python"],
    image: "/projects/fininsights-rag.png",
    imageAlt: "FinInsights-RAG dashboard preview",
    links: { demo: "#", github: "#" },
    featured: true,
  },
  {
    slug: "heart-valve-analyst",
    title: "AI Heart Valve Analyst",
    category: "Multimodal AI · Full-stack",
    summary:
      "A multimodal analysis system built on a clean 3-layer architecture, engineered so the LLM can only ever return valid, structured output.",
    highlights: [
      "Strict Pydantic schemas → 100% structured JSON responses",
      "Stress-tested against hundreds of edge cases",
      "FastAPI backend + React frontend + Gemini API",
      "Fully Dockerized for one-command deployment",
    ],
    tech: ["FastAPI", "React", "Gemini API", "Pydantic", "Docker", "Python"],
    image: "/projects/heart-valve-analyst.png",
    imageAlt: "AI Heart Valve Analyst interface preview",
    links: { github: "#" },
  },
  {
    slug: "news-sentiment",
    title: "Real-Time News Sentiment",
    category: "Big Data · Streaming ML",
    summary:
      "A PySpark ML pipeline that classifies financial news headlines every 60 seconds and streams results to a live dashboard.",
    highlights: [
      "Spark ML pipeline: CountVectorizer → Logistic Regression",
      "Classifies fresh financial headlines on a 60-second cycle",
      "Live Streamlit dashboard of market sentiment",
    ],
    tech: ["PySpark", "Spark MLlib", "Logistic Regression", "CountVectorizer", "Streamlit"],
    image: "/projects/news-sentiment.png",
    imageAlt: "Real-time news sentiment dashboard preview",
    links: { github: "#" },
  },
  {
    slug: "skin-cancer-classification",
    title: "Skin Cancer Classification",
    category: "Computer Vision · Deep Learning",
    summary:
      "Transfer-learning study comparing VGG16 and MobileNet for skin lesion classification, weighing accuracy against deployment efficiency.",
    highlights: [
      "VGG16 reached 86.66% accuracy; MobileNet 82.72%",
      "Transfer learning with dropout 0.5 to curb overfitting",
      "Weighed accuracy against deployment efficiency for real-world use",
    ],
    tech: ["VGG16", "MobileNet", "Transfer Learning", "CNNs", "Python"],
    image: "/projects/skin-cancer.png",
    imageAlt: "Skin cancer classification model comparison preview",
    links: { github: "#" },
  },
  {
    slug: "deep-rl-portfolio",
    title: "Deep RL for Portfolio Management",
    category: "MSc Thesis · Reinforcement Learning",
    summary:
      "Benchmarked PPO, A2C and TD3 agents on a custom Gymnasium trading environment with a leakage-proof 13-feature pipeline.",
    highlights: [
      "PPO, A2C and TD3 via Stable-Baselines3 + PyTorch",
      "Custom Gymnasium environment for portfolio allocation",
      "Leakage-proof 13-feature engineering pipeline",
    ],
    tech: ["Stable-Baselines3", "PyTorch", "Gymnasium", "PPO · A2C · TD3", "Python"],
    image: "/projects/deep-rl.png",
    imageAlt: "Deep reinforcement learning portfolio results preview",
    links: { github: "#" },
    compact: true,
  },
];
