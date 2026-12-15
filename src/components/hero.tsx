"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, FileText, MapPin } from "lucide-react";
import Image from "next/image";
import { useRef } from "react";
import { site } from "@/data/site";
import { ChartBars, CodeBrackets, NodeGraph, Sparkle, Squiggle } from "./doodles";
import { GithubIcon, LinkedinIcon } from "./icons";

const ease = [0.22, 1, 0.36, 1] as const;

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: 0.15 + i * 0.09, ease },
  }),
};

const ticker = [
  "Retrieval-Augmented Generation",
  "LLM Engineering",
  "Machine Learning",
  "Deep Learning",
  "PySpark",
  "Reinforcement Learning",
  "Computer Vision",
  "Google Cloud",
];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const avatarY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const blockY = useTransform(scrollYProgress, [0, 1], [0, 40]);

  return (
    <section
      ref={ref}
      id="top"
      aria-label="Introduction"
      className="relative flex min-h-dvh flex-col overflow-hidden pt-16"
    >
      {/* soft accent glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-10 size-[620px] rounded-full bg-accent/20 blur-[140px]"
      />
      <div aria-hidden="true" className="dot-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_30%_40%,black,transparent_70%)]" />

      <div className="relative mx-auto grid w-full max-w-7xl flex-1 items-center gap-y-2 px-5 pb-10 pt-6 sm:px-8 lg:grid-cols-12 lg:pt-0">
        {/* Visual: block + avatar + doodles */}
        <div className="relative order-1 mx-auto h-[400px] w-full max-w-[420px] sm:h-[500px] lg:order-2 lg:col-span-6 lg:h-[640px] lg:max-w-none">
          <motion.div
            style={{ y: blockY }}
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ duration: 1, ease, delay: 0.1 }}
            className="absolute inset-x-[18%] bottom-0 h-[72%] origin-bottom overflow-hidden rounded-t-[10px] border-[1.5px] border-b-0 border-accent/80 bg-gradient-to-b from-charcoal to-ink shadow-[0_0_70px_-12px_rgba(255,194,51,0.45),inset_0_1px_30px_-8px_rgba(255,194,51,0.35)] lg:left-[10%] lg:right-[24%]"
          >
            {/* warm halo behind her head + fine hatch so the block reads as a crafted object, not a flat box */}
            <span aria-hidden="true" className="absolute inset-x-0 -top-1/4 h-3/4 bg-[radial-gradient(closest-side,rgba(255,194,51,0.22),transparent)]" />
            <span aria-hidden="true" className="absolute inset-0 opacity-[0.06] [background-image:repeating-linear-gradient(135deg,#ffc233_0_1px,transparent_1px_9px)]" />
            <span className="absolute right-2.5 top-3 hidden font-mono sm:block text-[10px] uppercase tracking-[0.2em] text-accent/70 [writing-mode:vertical-rl]">
              fig. 01: the human
            </span>
          </motion.div>

          {/* Clip at the block's bottom edge so the floating bust never shows a cut-off line. */}
          <div className="absolute inset-0 [clip-path:inset(-50%_-50%_0_-50%)]">
            <motion.div
              style={{ y: avatarY }}
              className="absolute inset-x-[7%] -bottom-6 lg:left-[1%] lg:right-[15%]"
            >
              <motion.div
                initial={{ opacity: 0, y: 80 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.1, ease, delay: 0.35 }}
              >
                <div className="animate-float">
                <Image
                  src="/avatar.png"
                  alt={`Illustrated avatar of ${site.name}`}
                  width={900}
                  height={1028}
                  preload
                  fetchPriority="high"
                  sizes="(min-width: 1024px) 460px, (min-width: 640px) 400px, 86vw"
                  className="h-auto w-full select-none drop-shadow-[0_30px_40px_rgba(0,0,0,0.45)]"
                  draggable={false}
                />
                </div>
              </motion.div>
            </motion.div>
          </div>

          {/* doodles */}
          <motion.div
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1, duration: 0.6, ease }}
            className="pointer-events-none absolute inset-0 text-accent"
          >
            <ChartBars className="absolute left-0 top-[18%] w-12 sm:w-14 lg:left-[2%] lg:top-[6%]" />
            <CodeBrackets className="absolute right-0 top-[14%] w-14 sm:w-16 lg:right-0" />
            <Sparkle className="absolute left-[16%] top-[4%] w-5" delay={0.4} />
            <Sparkle className="absolute right-[10%] top-[34%] w-7" delay={1.2} />
            <Sparkle className="absolute left-[2%] top-[52%] w-4" delay={2} />
            <Squiggle className="absolute -left-2 bottom-[10%] hidden w-20 lg:block" />
            <NodeGraph className="absolute right-[2%] bottom-[38%] hidden w-11 sm:block" />
          </motion.div>
        </div>

        {/* Text */}
        <div className="relative z-20 order-2 -mt-4 flex flex-col items-start lg:order-1 lg:col-span-6 lg:mt-0">
          <motion.p
            custom={0}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="order-4 mt-7 inline-flex items-center gap-2 rounded-full border lg:order-none lg:mb-5 lg:mt-0 border-line bg-ink/60 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-muted backdrop-blur"
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-70" />
              <span className="relative inline-flex size-2 rounded-full bg-accent" />
            </span>
            Open to Data Science &amp; ML roles
          </motion.p>

          <h1 className="order-1 font-display text-[clamp(3.6rem,12vw,10rem)] font-bold leading-[0.86] tracking-[-0.045em] [text-shadow:0_4px_30px_rgba(11,11,11,0.55)] lg:order-none">
            <motion.span custom={1} variants={fadeUp} initial="hidden" animate="show" className="block">
              Ayisha
            </motion.span>
            <motion.span
              custom={2}
              variants={fadeUp}
              initial="hidden"
              animate="show"
              className="block whitespace-nowrap lg:pl-[30%]"
            >
              Rima M<span className="text-accent">.</span>
            </motion.span>
          </h1>

          <motion.p
            custom={3}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="order-2 mt-6 font-display text-xl font-medium lg:order-none tracking-tight text-paper sm:text-2xl"
          >
            Data Scientist <span className="text-accent">/</span> AI-ML Engineer
          </motion.p>
          <motion.p
            custom={4}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="order-3 mt-3 max-w-xl text-base lg:order-none leading-relaxed text-muted sm:text-lg"
          >
            I build LLM and machine-learning systems that{" "}
            <span className="text-paper">show their work</span>: citation-backed RAG, schema-strict
            GenAI APIs, and leakage-proof ML pipelines.
          </motion.p>

          <motion.div
            custom={5}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="order-5 mt-8 flex flex-wrap items-center gap-3 lg:order-none"
          >
            <a
              href="#work"
              className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 font-medium text-ink transition-transform hover:-translate-y-0.5"
            >
              View my work
              <ArrowDownRight className="size-4 transition-transform group-hover:rotate-[-45deg]" />
            </a>
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full border border-paper/25 px-6 py-3.5 font-medium transition-colors hover:border-paper hover:bg-paper hover:text-ink"
            >
              Get in touch
              <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            {site.resume && (
              <a
                href={site.resume}
                className="inline-flex items-center gap-2 rounded-full px-4 py-3.5 text-sm text-muted transition-colors hover:text-paper"
              >
                <FileText className="size-4" /> CV
              </a>
            )}
            <div className="ml-1 flex items-center gap-1">
              <a
                href={site.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="grid size-11 place-items-center rounded-full text-muted transition-colors hover:bg-surface-2 hover:text-paper"
              >
                <GithubIcon />
              </a>
              <a
                href={site.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="grid size-11 place-items-center rounded-full text-muted transition-colors hover:bg-surface-2 hover:text-paper"
              >
                <LinkedinIcon />
              </a>
            </div>
          </motion.div>

          <motion.dl
            custom={6}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="order-6 mt-10 grid w-full max-w-xl grid-cols-2 lg:order-none gap-x-6 gap-y-3 border-t border-line pt-5 text-sm sm:grid-cols-3"
          >
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">Now</dt>
              <dd className="mt-1">ML Intern, ThinkNeural AI</dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">Education</dt>
              <dd className="mt-1">MSc CS &amp; Data Analytics</dd>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">Based in</dt>
              <dd className="mt-1 inline-flex items-center gap-1">
                <MapPin className="size-3.5 text-accent" /> {site.location}
              </dd>
            </div>
          </motion.dl>
        </div>
      </div>

      {/* ticker */}
      <div className="relative border-y border-line bg-surface/60 py-4" aria-hidden="true">
        <div className="flex w-max animate-marquee gap-10 whitespace-nowrap font-display text-sm uppercase tracking-[0.2em] text-muted">
          {[...ticker, ...ticker].map((t, i) => (
            <span key={i} className="flex items-center gap-10">
              {t}
              <span className="text-accent">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
