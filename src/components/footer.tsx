import { ArrowUp } from "lucide-react";
import { nav, site } from "@/data/site";
import { GithubIcon, LinkedinIcon } from "./icons";

export function Footer() {
  return (
    <footer className="relative border-t border-line">
      <div className="mx-auto max-w-7xl px-5 pb-10 pt-16 sm:px-8">
        <p
          aria-hidden="true"
          className="select-none font-display text-[clamp(3rem,13vw,11rem)] font-bold leading-[0.85] tracking-[-0.05em] text-transparent [-webkit-text-stroke:1.5px_rgb(243_239_231/0.3)]"
        >
          Ayisha Rima M<span className="text-accent [-webkit-text-stroke:0]">.</span>
        </p>
        <div className="mt-10 flex flex-col gap-6 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted">
            {site.name} · {site.role}
          </p>
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted">
            {nav.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="transition-colors hover:text-paper">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-2">
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="grid size-10 place-items-center rounded-full border border-line text-muted transition-colors hover:border-paper hover:text-paper"
            >
              <GithubIcon className="size-4" />
            </a>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="grid size-10 place-items-center rounded-full border border-line text-muted transition-colors hover:border-paper hover:text-paper"
            >
              <LinkedinIcon className="size-4" />
            </a>
            <a
              href="#top"
              aria-label="Back to top"
              className="grid size-10 place-items-center rounded-full bg-accent text-ink transition-transform hover:-translate-y-1"
            >
              <ArrowUp className="size-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
