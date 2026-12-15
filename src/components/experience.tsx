import { ArrowUpRight, Award, Briefcase, GraduationCap } from "lucide-react";
import { certifications, education, experience } from "@/data/experience";
import { Reveal, SectionHeading } from "./reveal";

function TimelineItem({
  icon: Icon,
  kicker,
  title,
  org,
  meta,
  children,
  delay = 0,
}: {
  icon: typeof Briefcase;
  kicker: string;
  title: string;
  org: string;
  meta?: string[];
  children?: React.ReactNode;
  delay?: number;
}) {
  return (
    <Reveal as="li" delay={delay} className="relative sm:pl-16">
      <span
        aria-hidden="true"
        className="absolute left-0 top-0 hidden size-11 place-items-center rounded-full border border-accent/40 bg-ink text-accent sm:grid"
      >
        <Icon className="size-[18px]" />
      </span>
      <div className="group rounded-2xl border border-line bg-surface p-6 transition-colors duration-300 hover:border-accent/50 sm:p-7">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">{kicker}</p>
        <h3 className="mt-3 font-display text-2xl font-bold tracking-tight sm:text-3xl">{title}</h3>
        <p className="mt-1 text-lg text-paper/85">{org}</p>
        {meta && meta.filter(Boolean).length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-2">
            {meta.filter(Boolean).map((m) => (
              <li key={m} className="rounded-full border border-line px-3 py-1 font-mono text-[11px] text-muted">
                {m}
              </li>
            ))}
          </ul>
        )}
        {children}
      </div>
    </Reveal>
  );
}

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          index="04"
          label="Experience"
          id="experience-title"
          title={
            <>
              Where I&apos;ve been <span className="text-accent">putting it to work.</span>
            </>
          }
        />

        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          {/* timeline */}
          <ol className="relative space-y-6 lg:col-span-7">
            <span
              aria-hidden="true"
              className="absolute bottom-6 left-[22px] top-6 hidden w-px bg-gradient-to-b from-accent/60 via-line to-transparent sm:block"
            />
            {experience.map((r, i) => (
              <TimelineItem
                key={r.org}
                icon={Briefcase}
                kicker="Experience"
                title={r.role}
                org={r.org}
                meta={[r.mode ?? "", r.period ?? ""]}
                delay={i * 0.08}
              >
                <p className="mt-5 leading-relaxed text-muted">{r.summary}</p>
                {r.points.length > 0 && (
                  <ul className="mt-4 space-y-2.5">
                    {r.points.map((p) => (
                      <li key={p} className="flex gap-3 leading-snug text-muted">
                        <span aria-hidden="true" className="mt-[7px] size-1.5 shrink-0 rotate-45 bg-accent" />
                        {p}
                      </li>
                    ))}
                  </ul>
                )}
                {r.tags && (
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {r.tags.map((t) => (
                      <li key={t} className="rounded-full bg-surface-2 px-3 py-1 text-xs text-paper/80">
                        {t}
                      </li>
                    ))}
                  </ul>
                )}
              </TimelineItem>
            ))}
            <TimelineItem
              icon={GraduationCap}
              kicker="Education"
              title={education.degree}
              org={education.school}
              meta={[education.period]}
              delay={0.12}
            >
              <p className="mt-5 leading-relaxed text-muted">{education.note}</p>
            </TimelineItem>
          </ol>

          {/* certifications */}
          <Reveal delay={0.1} className="lg:col-span-5">
            <div className="rounded-2xl border border-line bg-surface p-6 sm:p-7 lg:sticky lg:top-24">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-2xl font-bold tracking-tight">Certifications</h3>
                <Award className="size-6 text-accent" aria-hidden="true" />
              </div>
              <ul className="mt-6 divide-y divide-line">
                {certifications.map((c) => {
                  const body = (
                    <>
                      <span className="flex min-w-0 flex-col">
                        <span className="font-medium text-paper">
                          {c.title}
                          {c.count && c.count > 1 && (
                            <span className="ml-2 rounded-full bg-accent px-2 py-0.5 align-middle font-mono text-[10px] font-medium text-ink">
                              ×{c.count}
                            </span>
                          )}
                        </span>
                        <span className="mt-0.5 font-mono text-xs text-muted">{c.issuer}</span>
                      </span>
                      {c.url && (
                        <ArrowUpRight className="size-4 shrink-0 text-muted transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                      )}
                    </>
                  );
                  const cls = "group flex items-center justify-between gap-4 py-4 transition-colors";
                  return (
                    <li key={c.title}>
                      {c.url ? (
                        <a
                          href={c.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`${cls} -mx-3 rounded-xl px-3 hover:bg-surface-2`}
                        >
                          {body}
                        </a>
                      ) : (
                        <div className={cls}>{body}</div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
