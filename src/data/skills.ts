// Skills, grouped. Add, remove or reorder freely (first items read as strongest).
// `icon` picks the card icon: "genai" | "ml" | "code" | "analytics".
// `wide` makes the card span two columns on larger screens.

export type SkillGroup = {
  title: string;
  blurb: string;
  icon: "genai" | "ml" | "code" | "analytics";
  skills: string[];
  wide?: boolean;
};

export const skillGroups: SkillGroup[] = [
  {
    title: "GenAI & LLMs",
    blurb: "Grounded, guardrailed LLM systems",
    icon: "genai",
    skills: [
      "RAG",
      "LangGraph Agents",
      "LangChain",
      "LlamaIndex",
      "FAISS",
      "Hugging Face Embeddings",
      "Prompt Engineering",
      "Gemini API",
      "OpenAI API",
      "Groq API",
      "Anthropic API",
    ],
    wide: true,
  },
  {
    title: "ML & Deep Learning",
    blurb: "From classic ML to vision and RL",
    icon: "ml",
    skills: [
      "PyTorch",
      "TensorFlow",
      "Keras",
      "Scikit-learn",
      "XGBoost",
      "CNN",
      "YOLO",
      "Multi-Object Tracking",
      "NLP",
      "Deep RL",
    ],
  },
  {
    title: "Programming & Deployment",
    blurb: "Shipping it",
    icon: "code",
    skills: [
      "Python",
      "SQL",
      "NoSQL",
      "PostgreSQL",
      "Pandas",
      "FastAPI",
      "REST",
      "React",
      "Docker",
      "Git / GitHub",
      "GCP",
      "MLOps",
    ],
    wide: true,
  },
  {
    title: "Analytics",
    blurb: "Turning data into dashboards",
    icon: "analytics",
    skills: ["Looker Studio", "Excel", "PySpark"],
  },
];
