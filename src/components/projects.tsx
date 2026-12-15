"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronDown, ChevronUp, Star } from "lucide-react";
import Image from "next/image";
import { useCallback, useState } from "react";
import { projects, type Project } from "@/data/projects";
import { GithubIcon } from "./icons";
import { Reveal, SectionHeading } from "./reveal";

const ease = [0.22, 1, 0.36, 1] as const;
const showcase = projects.filter((p) => !p.compact);
const compact = projects.filter((p) => p.compact);
const pad = (n: number) => String(n).padStart(2, "0");

function isExternal(href: string) {
  return /^https?:\/\//.test(href);
}

function ProjectLinks({ project, size = "md" }: { project: Project; size?: "md" | "sm" }) {
  const base =
    size === "md"
      ? "inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium transition-all"
      : "inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-all";
  return (
    <div className="flex flex-wrap gap-3">
      {project.links.demo && (
        <a
          href={project.links.demo}
          {...(isExternal(project.links.demo) && { target: "_blank", rel: "noopener noreferrer" })}
          className={`${base} group bg-accent text-ink hover:-translate-y-0.5 hover:bg-accent-soft`}
          aria-label={`Live demo of ${project.title}`}
        >
          Live Demo
          <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
      )}
      {project.links.github && (
        <a
          href={project.links.github}
          {...(isExternal(project.links.github) && { target: "_blank", rel: "noopener noreferrer" })}
          className={`${base} border border-paper/20 hover:border-paper hover:bg-paper hover:text-ink`}
          aria-label={`${project.title} source code on GitHub`}
        >
          <GithubIcon className="size-4" />
          GitHub
        </a>
      )}
    </div>
  );
}

function TechTags({ tech }: { tech: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Tech stack">
      {tech.map((t) => (
        <li
          key={t}
          className="rounded-full border border-line bg-surface-2 px-3 py-1 font-mono text-[11px] text-paper/80"
        >
          {t}
        </li>
      ))}
    </ul>
  );
}

function Highlights({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map((h) => (
        <li key={h} className="flex gap-3 text-[15px] leading-snug text-muted">
          <span aria-hidden="true" className="mt-[7px] size-1.5 shrink-0 rotate-45 bg-accent" />
          {h}
        </li>
      ))}
    </ul>
  );
}

function FeaturedBadge() {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/15 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
      <Star className="size-3 fill-current" aria-hidden="true" /> Featured
    </span>
  );
}

/* ───────────────────────── Desktop showcase ───────────────────────── */

function Showcase() {
  const [[index, dir], setState] = useState<[number, number]>([0, 1]);
  const project = showcase[index];

  const go = useCallback((next: number) => {
    setState(([cur]) => {
      const n = (next + showcase.length) % showcase.length;
      return [n, n > cur || (cur === showcase.length - 1 && n === 0) ? 1 : -1];
    });
  }, []);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      go(index + 1);
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      go(index - 1);
    }
  };

  const slide = {
    enter: (d: number) => ({ y: d * 60, opacity: 0 }),
    center: { y: 0, opacity: 1 },
    exit: (d: number) => ({ y: d * -60, opacity: 0 }),
  };

  return (
    <div
      className="hidden lg:block"
      role="region"
      aria-roledescription="carousel"
      aria-label="Project showcase"
      onKeyDown={onKeyDown}
    >
      <p className="sr-only" aria-live="polite">
        Project {index + 1} of {showcase.length}: {project.title}
      </p>
      <div className="grid grid-cols-[2.75rem_minmax(0,1.5fr)_minmax(0,1fr)] items-center gap-8 xl:gap-12">
        {/* rail */}
        <div className="flex flex-col items-center gap-3">
          <button
            type="button"
            onClick={() => go(index - 1)}
            aria-label="Previous project"
            className="grid size-11 place-items-center rounded-full border border-line text-muted transition-colors hover:border-accent hover:text-accent"
          >
            <ChevronUp className="size-5" />
          </button>
          <ol className="flex flex-col items-center gap-1 py-2">
            {showcase.map((p, i) => (
              <li key={p.slug}>
                <button
                  type="button"
                  onClick={() => go(i)}
                  aria-label={`Show ${p.title}`}
                  aria-current={i === index}
                  className={`relative flex h-9 w-11 items-center justify-center font-mono text-xs transition-colors ${
                    i === index ? "text-accent" : "text-muted hover:text-paper"
                  }`}
                >
                  {i === index && (
                    <motion.span
                      layoutId="rail-active"
                      className="absolute -left-1 top-1/2 h-5 w-0.5 -translate-y-1/2 bg-accent"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    />
                  )}
                  {pad(i + 1)}
                </button>
              </li>
            ))}
          </ol>
          <button
            type="button"
            onClick={() => go(index + 1)}
            aria-label="Next project"
            className="grid size-11 place-items-center rounded-full border border-line text-muted transition-colors hover:border-accent hover:text-accent"
          >
            <ChevronDown className="size-5" />
          </button>
        </div>

        {/* preview */}
        <div className="group relative">
          <div
            aria-hidden="true"
            className="absolute -inset-3 -z-10 rounded-[28px] bg-accent/0 blur-2xl transition-colors duration-500 group-hover:bg-accent/15"
          />
          <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-line bg-surface">
            <AnimatePresence initial={false} custom={dir} mode="popLayout">
              <motion.div
                key={project.slug}
                custom={dir}
                variants={{
                  enter: (d: number) => ({ y: d > 0 ? "100%" : "-100%" }),
                  center: { y: 0 },
                  exit: (d: number) => ({ y: d > 0 ? "-30%" : "30%", opacity: 0.4 }),
                }}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.7, ease }}
                className="absolute inset-0"
              >
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  fill
                  sizes="(min-width: 1280px) 700px, 55vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </motion.div>
            </AnimatePresence>
          </div>
          <span className="absolute -bottom-4 -right-4 grid size-16 place-items-center rounded-full bg-accent font-display text-lg font-bold text-ink shadow-xl shadow-black/40">
            {pad(index + 1)}
          </span>
        </div>

        {/* details */}
        <div className="relative min-h-[500px]">
          <AnimatePresence initial={false} custom={dir} mode="wait">
            <motion.article
              key={project.slug}
              custom={dir}
              variants={slide}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.4, ease }}
              className="flex flex-col gap-5"
            >
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-muted">
                  {project.category}
                </span>
                {project.featured && <FeaturedBadge />}
              </div>
              <h3 className="font-display text-4xl font-bold leading-[1] tracking-[-0.03em]">
                {project.title}
              </h3>
              <p className="text-[17px] leading-relaxed text-paper/85">{project.summary}</p>
              <Highlights items={project.highlights} />
              <TechTags tech={project.tech} />
              <div className="pt-1">
                <ProjectLinks project={project} />
              </div>
            </motion.article>
          </AnimatePresence>
        </div>
      </div>

      {/* progress bar */}
      <div className="mt-14 flex items-center gap-4">
        <span className="font-mono text-xs text-muted">
          {pad(index + 1)} / {pad(showcase.length)}
        </span>
        <div className="h-px flex-1 bg-line">
          <motion.div
            className="h-px bg-accent"
            animate={{ width: `${((index + 1) / showcase.length) * 100}%` }}
            transition={{ duration: 0.6, ease }}
          />
        </div>
        <span className="font-mono text-xs text-muted">use ↑ ↓ to browse</span>
      </div>
    </div>
  );
}

/* ───────────────────────── Mobile / tablet cards ───────────────────────── */

function StackedCard({ project, i }: { project: Project; i: number }) {
  return (
    <Reveal as="article" className="overflow-hidden rounded-2xl border border-line bg-surface">
      <div className="relative aspect-[16/10]">
        <Image
          src={project.image}
          alt={project.imageAlt}
          fill
          sizes="(min-width: 768px) 90vw, 100vw"
          className="object-cover"
        />
        <span className="absolute left-3 top-3 rounded-full bg-ink/80 px-2.5 py-1 font-mono text-[11px] text-accent backdrop-blur">
          {pad(i + 1)}
        </span>
      </div>
      <div className="flex flex-col gap-4 p-5 sm:p-7">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">{project.category}</span>
          {project.featured && <FeaturedBadge />}
        </div>
        <h3 className="font-display text-3xl font-bold tracking-tight">{project.title}</h3>
        <p className="leading-relaxed text-paper/85">{project.summary}</p>
        <Highlights items={project.highlights} />
        <TechTags tech={project.tech} />
        <ProjectLinks project={project} />
      </div>
    </Reveal>
  );
}

function CompactCard({ project }: { project: Project }) {
  return (
    <Reveal
      as="article"
      className="group grid overflow-hidden rounded-2xl border border-line bg-surface transition-colors hover:border-accent/50 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:grid-cols-[minmax(0,1fr)_minmax(0,2.4fr)]"
    >
      <div className="relative aspect-[16/10] overflow-hidden sm:aspect-auto sm:min-h-full">
        <Image
          src={project.image}
          alt={project.imageAlt}
          fill
          sizes="(min-width: 1024px) 360px, (min-width: 640px) 40vw, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-col gap-3 p-5 sm:p-6">
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">{project.category}</span>
        <h3 className="font-display text-2xl font-bold tracking-tight">{project.title}</h3>
        <p className="text-[15px] leading-relaxed text-muted">{project.summary}</p>
        <TechTags tech={project.tech} />
        <div className="pt-1">
          <ProjectLinks project={project} size="sm" />
        </div>
      </div>
    </Reveal>
  );
}

export function Projects() {
  return (
    <section id="work" aria-labelledby="work-title" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          index="02"
          label="Selected work"
          id="work-title"
          title={
            <>
              Things I&apos;ve built, <span className="text-outline">and why they hold up.</span>
            </>
          }
        />

        <Reveal>
          <Showcase />
        </Reveal>

        <div className="flex flex-col gap-6 lg:hidden">
          {showcase.map((p, i) => (
            <StackedCard key={p.slug} project={p} i={i} />
          ))}
        </div>

        {compact.length > 0 && (
          <div className="mt-6 lg:mt-20">
            <p className="mb-4 hidden font-mono text-xs uppercase tracking-[0.2em] text-muted lg:block">
              <span className="text-accent">+</span> Also
            </p>
            <div className="flex flex-col gap-6">
              {compact.map((p) => (
                <CompactCard key={p.slug} project={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
