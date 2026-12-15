"use client";

import { animate, motion, useInView } from "framer-motion";
import { Fragment, useEffect, useRef, useState } from "react";
import { aboutParagraphs, aboutTitle, stats } from "@/data/about";
import { Reveal, SectionHeading } from "./reveal";

function CountUp({ to, suffix }: { to: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, { duration: 1.2, ease: "easeOut", onUpdate: (v) => setValue(Math.round(v)) });
    return () => controls.stop();
  }, [inView, to]);
  return (
    <span ref={ref} aria-label={`${to}${suffix}`}>
      <span aria-hidden="true">
        {value}
        {suffix}
      </span>
    </span>
  );
}

function StatValue({ value }: { value: string }) {
  const m = /^(\d+)(%?)$/.exec(value);
  return m ? <CountUp to={Number(m[1])} suffix={m[2]} /> : <>{value}</>;
}

// Renders **highlighted** words from the data file.
function RichText({ text }: { text: string }) {
  return (
    <>
      {text.split(/\*\*(.+?)\*\*/g).map((part, i) =>
        i % 2 ? (
          <span key={i} className="text-paper">
            {part}
          </span>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}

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
              {aboutTitle.lead} <span className="text-accent">{aboutTitle.accent}</span>
            </>
          }
        />

        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="space-y-5 text-lg leading-relaxed text-muted lg:col-span-6" delay={0.05}>
            {aboutParagraphs.map((p) => (
              <p key={p.slice(0, 24)}>
                <RichText text={p} />
              </p>
            ))}
          </Reveal>

          <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
            {stats.map((s, i) => (
              <Reveal as="li" key={s.label} delay={0.1 + i * 0.08}>
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-accent/60"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-y-0 left-0 w-1 origin-bottom scale-y-0 bg-accent transition-transform duration-300 group-hover:scale-y-100"
                  />
                  <span className="whitespace-nowrap font-display text-[2.6rem] font-bold leading-none tracking-tight text-accent tabular-nums">
                    <StatValue value={s.value} />
                  </span>
                  <span className="mt-4 font-medium leading-snug text-paper">{s.label}</span>
                  <span className="mt-1 font-mono text-xs text-muted">{s.note}</span>
                </motion.div>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
