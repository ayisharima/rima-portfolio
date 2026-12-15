"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, Mail, MapPin, Send } from "lucide-react";
import { useState } from "react";
import { site } from "@/data/site";
import { GithubIcon, LinkedinIcon } from "./icons";
import { Reveal, SectionHeading } from "./reveal";

const channels = [
  { label: "LinkedIn", value: "in/ayisha-rima", href: site.linkedin, icon: LinkedinIcon },
  { label: "GitHub", value: "@ayisharima", href: site.github, icon: GithubIcon },
];

function CopyEmail() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  };
  return (
    <div className="group flex items-center gap-2 rounded-2xl border border-line bg-surface p-2 pl-5 transition-colors hover:border-accent/50">
      <Mail className="size-5 shrink-0 text-accent" aria-hidden="true" />
      <a
        href={`mailto:${site.email}`}
        className="min-w-0 flex-1 truncate py-3 font-display text-lg font-medium tracking-tight sm:text-xl"
      >
        {site.email}
      </a>
      <button
        type="button"
        onClick={copy}
        className="relative grid size-11 shrink-0 place-items-center rounded-xl bg-surface-2 text-muted transition-colors hover:bg-accent hover:text-ink"
        aria-label={copied ? "Email copied" : "Copy email address"}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={copied ? "ok" : "copy"}
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.5, opacity: 0 }}
            transition={{ duration: 0.15 }}
          >
            {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
          </motion.span>
        </AnimatePresence>
      </button>
      <span className="sr-only" aria-live="polite">
        {copied ? "Email address copied to clipboard" : ""}
      </span>
    </div>
  );
}

const field =
  "w-full rounded-xl border border-line bg-ink/60 px-4 py-3.5 text-paper placeholder:text-muted/60 outline-none transition-colors focus:border-accent focus-visible:outline-none";

function MailtoForm() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const subject = `Portfolio enquiry from ${name}`;
    const body = `${message}\n\n— ${name}${email ? ` (${email})` : ""}`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-4 rounded-2xl border border-line bg-surface p-6 sm:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="flex flex-col gap-2">
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">Name</span>
          <input name="name" required autoComplete="name" placeholder="Your name" className={field} />
        </label>
        <label className="flex flex-col gap-2">
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">Email</span>
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@company.com"
            className={field}
          />
        </label>
      </div>
      <label className="flex flex-col gap-2">
        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">Message</span>
        <textarea
          name="message"
          required
          rows={5}
          placeholder="Tell me about the role or project…"
          className={`${field} resize-y`}
        />
      </label>
      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
        <p className="text-sm text-muted" aria-live="polite">
          {sent ? "Opening your email app…" : "Opens in your email app. No data is stored."}
        </p>
        <button
          type="submit"
          className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 font-medium text-ink transition-all hover:-translate-y-0.5 hover:bg-accent-soft"
        >
          Send message
          <Send className="size-4 transition-transform group-hover:-rotate-12 group-hover:translate-x-0.5" />
        </button>
      </div>
    </form>
  );
}

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="relative overflow-hidden py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 left-1/2 size-[700px] -translate-x-1/2 rounded-full bg-accent/15 blur-[160px]"
      />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          index="05"
          label="Contact"
          id="contact-title"
          title={
            <>
              Got a role or a hard data problem? <span className="text-accent">Let&apos;s talk.</span>
            </>
          }
        />

        <div className="grid gap-10 lg:grid-cols-12">
          <Reveal className="flex flex-col gap-4 lg:col-span-5">
            <p className="mb-2 max-w-md text-lg leading-relaxed text-muted">
              I&apos;m open to Data Science, ML and GenAI roles. The fastest way to reach me is email.
            </p>
            <CopyEmail />
            {channels.map((c) => (
              <a
                key={c.label}
                href={c.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 rounded-2xl border border-line bg-surface px-5 py-4 transition-colors hover:border-accent/50"
              >
                <c.icon className="size-5 text-accent" />
                <span className="flex flex-1 flex-col">
                  <span className="font-medium">{c.label}</span>
                  <span className="font-mono text-xs text-muted">{c.value}</span>
                </span>
                <ArrowUpRight className="size-5 text-muted transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
              </a>
            ))}
            <p className="mt-2 flex items-center gap-2 pl-1 text-sm text-muted">
              <MapPin className="size-4 text-accent" aria-hidden="true" /> {site.location}
            </p>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-7">
            <MailtoForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
