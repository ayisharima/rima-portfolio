"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, Loader2, Mail, MapPin, Send } from "lucide-react";
import { useState } from "react";
import { site } from "@/data/site";
import { GithubIcon, LinkedinIcon } from "./icons";
import { Reveal, SectionHeading } from "./reveal";

const channels = [
  { label: "LinkedIn", value: "in/ayisha-rima-700000332", href: site.linkedin, icon: LinkedinIcon },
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
  "w-full rounded-xl border border-line bg-ink/60 px-4 py-3.5 text-paper placeholder:text-muted/60 outline-none transition-colors focus:border-accent focus-visible:outline-none aria-[invalid=true]:border-red-400/70";

const WEB3FORMS_URL = "https://api.web3forms.com/submit";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Status = "idle" | "sending" | "success" | "error";
type Fields = { name: string; email: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;

function validate({ name, email, message }: Fields): Errors {
  const errors: Errors = {};
  if (!name) errors.name = "Please enter your name.";
  if (!email) errors.email = "Please enter your email.";
  else if (!EMAIL_RE.test(email)) errors.email = "Please enter a valid email address.";
  if (!message) errors.message = "Please write a message.";
  return errors;
}

function FieldError({ id, children }: { id: string; children?: string }) {
  if (!children) return null;
  return (
    <span id={id} className="text-sm text-red-300">
      {children}
    </span>
  );
}

function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending") return;
    const form = e.currentTarget;
    const data = new FormData(form);
    const fields: Fields = {
      name: String(data.get("name") ?? "").trim(),
      email: String(data.get("email") ?? "").trim(),
      message: String(data.get("message") ?? "").trim(),
    };

    const found = validate(fields);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      setStatus("idle");
      form.querySelector<HTMLElement>(`[name="${Object.keys(found)[0]}"]`)?.focus();
      return;
    }

    // Honeypot: real visitors never see or tick this box, so a ticked box means a bot.
    if (data.get("botcheck")) {
      form.reset();
      setStatus("success");
      return;
    }

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;
    if (!accessKey) {
      console.error(
        "Contact form: NEXT_PUBLIC_WEB3FORMS_KEY was not set when this site was built. Add it in Vercel, then redeploy.",
      );
      setStatus("error");
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch(WEB3FORMS_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: accessKey,
          name: fields.name,
          email: fields.email,
          message: fields.message,
          subject: `Portfolio message from ${fields.name}`,
          botcheck: false,
        }),
      });
      const json = (await res.json().catch(() => null)) as { success?: boolean; message?: string } | null;
      if (!res.ok || !json?.success) {
        throw new Error(`Web3Forms rejected the message (HTTP ${res.status}): ${json?.message ?? "no details"}`);
      }
      form.reset();
      setStatus("success");
    } catch (err) {
      console.error("Contact form:", err);
      setStatus("error");
    }
  };

  const sending = status === "sending";
  const fieldProps = (name: keyof Fields) => ({
    name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
    onChange: () => errors[name] && setErrors((prev) => ({ ...prev, [name]: undefined })),
  });

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="flex flex-col gap-4 rounded-2xl border border-line bg-surface p-6 sm:p-8"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="flex flex-col gap-2">
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">Name</span>
          <input {...fieldProps("name")} required autoComplete="name" placeholder="Your name" className={field} />
          <FieldError id="name-error">{errors.name}</FieldError>
        </label>
        <label className="flex flex-col gap-2">
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">Email</span>
          <input
            {...fieldProps("email")}
            type="email"
            required
            autoComplete="email"
            placeholder="you@company.com"
            className={field}
          />
          <FieldError id="email-error">{errors.email}</FieldError>
        </label>
      </div>
      <label className="flex flex-col gap-2">
        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">Message</span>
        <textarea
          {...fieldProps("message")}
          required
          rows={5}
          placeholder="Tell me about the role or project…"
          className={`${field} resize-y`}
        />
        <FieldError id="message-error">{errors.message}</FieldError>
      </label>

      {/* Honeypot for spam bots: hidden from people and screen readers. */}
      <input
        type="checkbox"
        name="botcheck"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
        style={{ display: "none" }}
      />

      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
        <div className="min-h-5 max-w-sm text-sm" role="status" aria-live="polite">
          {status === "success" && (
            <p className="flex items-start gap-2 text-paper">
              <Check className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
              Thanks! Your message is on its way. I&apos;ll reply soon.
            </p>
          )}
          {status === "error" && (
            <p className="text-red-300">
              Something went wrong. Please email me directly at{" "}
              <a href={`mailto:${site.email}`} className="underline underline-offset-2 hover:text-paper">
                {site.email}
              </a>
            </p>
          )}
        </div>
        <button
          type="submit"
          disabled={sending}
          aria-disabled={sending}
          className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 font-medium text-ink transition-all hover:-translate-y-0.5 hover:bg-accent-soft disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0 disabled:hover:bg-accent"
        >
          {sending ? (
            <>
              <Loader2 className="size-4 animate-spin" aria-hidden="true" />
              Sending...
            </>
          ) : (
            <>
              Send message
              <Send className="size-4 transition-transform group-hover:-rotate-12 group-hover:translate-x-0.5" />
            </>
          )}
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
              Got a role or a hard AI problem? <span className="text-accent">Let&apos;s talk.</span>
            </>
          }
        />

        <div className="grid gap-10 lg:grid-cols-12">
          <Reveal className="flex flex-col gap-4 lg:col-span-5">
            <p className="mb-2 max-w-md text-lg leading-relaxed text-muted">
              I&apos;m open to AI engineering, GenAI and computer vision roles: remote, hybrid or on-site, and happy to relocate. The fastest way to reach me is email.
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
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
