import { Brain, Code2, Database, Server, Sparkles } from "lucide-react";
import { skillGroups } from "@/data/skills";
import { Reveal, SectionHeading } from "./reveal";

const icons: Record<string, typeof Brain> = {
  "GenAI / LLMs": Sparkles,
  Languages: Code2,
  "ML / DL": Brain,
  "Data Engineering": Database,
  "Backend / DevOps": Server,
};

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="relative py-24 sm:py-32">
      <div aria-hidden="true" className="dot-grid pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,transparent,black_30%,black_70%,transparent)]" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          index="03"
          label="Toolkit"
          id="skills-title"
          title={
            <>
              The stack behind the <span className="text-accent">work.</span>
            </>
          }
        />

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, gi) => {
            const Icon = icons[group.title] ?? Sparkles;
            return (
              <Reveal
                key={group.title}
                delay={gi * 0.06}
                className={group.wide ? "md:col-span-2" : ""}
              >
                <div className="group relative h-full overflow-hidden rounded-2xl border border-line bg-surface p-6 transition-colors duration-300 hover:border-accent/50 sm:p-7">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-16 -top-16 size-48 rounded-full bg-accent/0 blur-3xl transition-colors duration-500 group-hover:bg-accent/20"
                  />
                  <div className="relative flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-display text-2xl font-bold tracking-tight">{group.title}</h3>
                      <p className="mt-1 text-sm text-muted">{group.blurb}</p>
                    </div>
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-line bg-surface-2 text-accent transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                  </div>
                  <ul className="relative mt-6 flex flex-wrap gap-2">
                    {group.skills.map((s) => (
                      <li
                        key={s}
                        className="cursor-default rounded-full border border-line bg-ink/60 px-3.5 py-1.5 text-sm text-paper/85 transition-all duration-200 hover:-translate-y-0.5 hover:border-accent hover:bg-accent hover:text-ink"
                      >
                        {s}
                      </li>
                    ))}
                  </ul>
                  <span
                    aria-hidden="true"
                    className="absolute bottom-4 right-6 font-mono text-xs text-muted/50"
                  >
                    {String(group.skills.length).padStart(2, "0")}
                  </span>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
