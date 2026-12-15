// Skills, grouped. TODO: review — these were derived from your projects and
// certifications. Add, remove or reorder freely (first items read as strongest).

export type SkillGroup = {
  title: string;
  blurb: string;
  skills: string[];
  wide?: boolean;
};

export const skillGroups: SkillGroup[] = [
  {
    title: "GenAI / LLMs",
    blurb: "Grounded, auditable LLM systems",
    skills: [
      "Retrieval-Augmented Generation",
      "LlamaIndex",
      "LlamaParse",
      "Groq · Llama 3.3 70B",
      "Gemini API",
      "HuggingFace Embeddings (BGE)",
      "Structured Outputs (Pydantic)",
      "Hallucination Detection",
      "Relevance Scoring",
      "Prompt Engineering",
    ],
    wide: true,
  },
  {
    title: "Languages",
    blurb: "Day-to-day tools",
    skills: ["Python", "SQL", "JavaScript"],
  },
  {
    title: "ML / DL",
    blurb: "From baselines to deep RL",
    skills: [
      "PyTorch",
      "Transfer Learning",
      "CNNs (VGG16, MobileNet)",
      "Logistic Regression",
      "Deep Reinforcement Learning",
      "PPO · A2C · TD3",
      "Stable-Baselines3",
      "Gymnasium",
      "Feature Engineering",
    ],
  },
  {
    title: "Data Engineering",
    blurb: "Pipelines that don't leak",
    skills: ["PySpark", "Spark MLlib", "Streaming Pipelines", "Pandas", "NumPy", "Data Analytics", "Leakage-safe Pipelines"],
  },
  {
    title: "Backend / DevOps",
    blurb: "Shipping it",
    skills: ["FastAPI", "Docker", "React", "Streamlit", "Google Cloud (GCP)", "Git & GitHub", "REST APIs"],
  },
];
