"use client";

import { animate, motion, useInView } from "framer-motion";
import { BadgeCheck, Briefcase, Layers } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { projects } from "@/data/projects";
import { Reveal, SectionHeading } from "./reveal";

function CountUp({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, { duration: 1.2, ease: "easeOut", onUpdate: (v) => setValue(Math.round(v)) });
    return () => controls.stop();
  }, [inView, to]);
  return <span ref={ref}>{String(value).padStart(2, "0")}</span>;
}

const stats = [
  {
    icon: Layers,
    value: <CountUp to={projects.length} />,
    label: "End-to-end projects",
    note: "RAG · GenAI · Spark · CV · RL",
  },
  {
    icon: BadgeCheck,
    value: "GCP",
    label: "Google Cloud certified",
    note: "Cloud Launchpad ×2",
  },
  {
    icon: Briefcase,
    value: "ML",
    label: "Data Science / ML Intern",
    note: "ThinkNeural AI · Hybrid",
  },
];

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          index="01"
          label="About"
          id="about-title"
          title={
            <>
              I like models that can <span className="text-accent">show their work.</span>
            </>
          }
        />

        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="space-y-5 text-lg leading-relaxed text-muted lg:col-span-7" delay={0.05}>
            <p>
              Hi, I&apos;m <span className="text-paper">Rima</span>. I&apos;m a data scientist who
              enjoys the less glamorous side of AI: making it <span className="text-paper">trustworthy</span>.
              That might mean a RAG system that cites the exact filing a number came from, an API that
              only ever returns valid JSON, or a training pipeline that can&apos;t leak tomorrow&apos;s
              data into today&apos;s model.
            </p>
            <p>
              My work spans LLMs and retrieval, classical ML on streaming data, computer vision and deep
              reinforcement learning, which became my MSc thesis in Computer Science &amp; Data
              Analytics at <span className="text-paper">Digital University Kerala (IIITM-K)</span>.
            </p>
            <p>
              These days I&apos;m a <span className="text-paper">Data Science / ML Intern at ThinkNeural AI</span>,
              working from Kozhikode, Kerala, and looking for a team where I can take models from
              notebook to production.
            </p>
          </Reveal>

          <ul className="grid gap-4 sm:grid-cols-3 lg:col-span-5 lg:grid-cols-1">
            {stats.map((s, i) => (
              <Reveal as="li" key={s.label} delay={0.1 + i * 0.08}>
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="group relative flex h-full items-center gap-5 overflow-hidden rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-accent/60 sm:flex-col sm:items-start lg:flex-row lg:items-center"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-y-0 left-0 w-1 origin-bottom scale-y-0 bg-accent transition-transform duration-300 group-hover:scale-y-100"
                  />
                  <span className="font-display text-5xl font-bold tracking-tight text-accent tabular-nums">
                    {s.value}
                  </span>
                  <span className="flex flex-col">
                    <span className="flex items-center gap-2 font-medium text-paper">
                      <s.icon className="size-4 text-muted" aria-hidden="true" />
                      {s.label}
                    </span>
                    <span className="mt-1 font-mono text-xs text-muted">{s.note}</span>
                  </span>
                </motion.div>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
