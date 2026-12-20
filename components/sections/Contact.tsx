"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Mail } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/BrandIcon";
import LiveClock from "@/components/ui/LiveClock";
import { contact, site } from "@/lib/data";

type Status = "idle" | "sending" | "sent" | "error";
type Errors = Partial<Record<"name" | "email" | "message", string>>;

const field =
  "w-full border-b border-black/15 bg-transparent py-3 text-[17px] tracking-[-0.01em] outline-none transition-colors placeholder:text-black/30 focus:border-black";

function Chip({ on, children, onClick }: { on: boolean; children: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={on}
      className={`rounded-full border px-4 py-2 text-[14px] transition-colors duration-300 ${
        on ? "border-black bg-black text-white" : "border-black/15 hover:border-black"
      }`}
    >
      {children}
    </button>
  );
}

export default function Contact() {
  const [services, setServices] = useState<string[]>([]);
  const [timeline, setTimeline] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [errorMsg, setErrorMsg] = useState("");

  const toggle = (s: string) => setServices((cur) => (cur.includes(s) ? cur.filter((x) => x !== s) : [...cur, s]));

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;

    const errs: Errors = {};
    if (!data.name?.trim()) errs.name = "Please tell us your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email ?? "")) errs.email = "Please enter a valid email address.";
    if ((data.message ?? "").trim().length < 10) errs.message = "Please add a few words about your project.";
    setErrors(errs);
    if (Object.keys(errs).length) return;

    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, services, timeline }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.ok) {
        if (json.errors) setErrors(json.errors);
        setErrorMsg(json.error ?? "Something went wrong.");
        setStatus("error");
        return;
      }
      form.reset();
      setServices([]);
      setTimeline("");
      setStatus("sent");
    } catch {
      setErrorMsg("Network error.");
      setStatus("error");
    }
  }

  const wa = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(`Hi ${site.name}, I'd like to talk about a project.`)}`;

  return (
    <section id="contact" data-theme="dark" className="bg-black pb-16 pt-8 md:pb-24">
      <div className="container-x">
        <div
          data-scale-in
          data-theme="light"
          className="grid gap-14 overflow-hidden rounded-[40px] bg-white px-6 py-14 text-black sm:px-10 md:py-20 lg:grid-cols-12 lg:gap-10 lg:px-16 lg:py-24"
        >
          {/* Left: pitch + direct channels */}
          <div className="flex flex-col lg:col-span-5">
            <p data-reveal className="eyebrow text-muted">Have an idea?</p>
            <h2 data-split className="t-h2 mt-6 max-w-[10ch]">
              Let&apos;s build the <span className="serif">bridge.</span>
            </h2>
            <p data-reveal className="mt-6 max-w-[38ch] text-[17px] leading-relaxed text-muted">
              Tell us about your product. We reply within one working day to set up a short call, and we agree on
              scope and cost together.
            </p>

            <div data-reveal className="mt-10 space-y-3">
              <a
                href={wa}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between gap-4 rounded-2xl border border-line p-4 transition-colors hover:border-black"
              >
                <span className="flex items-center gap-4">
                  <span className="grid size-11 place-items-center rounded-xl bg-surface">
                    <WhatsAppIcon className="size-6" />
                  </span>
                  <span>
                    <span className="block font-medium tracking-[-0.02em]">Chat on WhatsApp</span>
                    <span className="block text-[14px] text-muted">{site.phone}</span>
                  </span>
                </span>
                <ArrowUpRight className="size-5 transition-transform duration-500 ease-expo group-hover:rotate-45" />
              </a>
              <a
                href={`mailto:${site.email}`}
                className="group flex items-center justify-between gap-4 rounded-2xl border border-line p-4 transition-colors hover:border-black"
              >
                <span className="flex items-center gap-4">
                  <span className="grid size-11 place-items-center rounded-xl bg-surface">
                    <Mail className="size-5" />
                  </span>
                  <span>
                    <span className="block font-medium tracking-[-0.02em]">Email us</span>
                    <span className="block text-[14px] text-muted">{site.email}</span>
                  </span>
                </span>
                <ArrowUpRight className="size-5 transition-transform duration-500 ease-expo group-hover:rotate-45" />
              </a>
            </div>

            <p className="eyebrow mt-auto hidden pt-10 text-muted lg:block">
              {site.city}, PK — <LiveClock />
            </p>
          </div>

          {/* Right: form */}
          <div className="lg:col-span-7">
            {status === "sent" ? (
              <div className="flex h-full min-h-[420px] flex-col items-start justify-center rounded-[28px] bg-surface p-10">
                <span className="grid size-14 place-items-center rounded-full bg-black text-white">
                  <Check className="size-6" />
                </span>
                <h3 className="t-h3 mt-8">Thank you, message received.</h3>
                <p className="mt-3 max-w-[40ch] text-[17px] leading-relaxed text-muted">
                  We&apos;ll get back to you within one working day. For anything urgent, message us on WhatsApp.
                </p>
                <button onClick={() => setStatus("idle")} className="mt-8 text-[15px] font-medium underline underline-offset-4">
                  Send another message
                </button>
              </div>
            ) : (
              <form data-reveal noValidate onSubmit={onSubmit} className="space-y-10">
                <div className="grid gap-8 sm:grid-cols-2">
                  <label className="block">
                    <span className="eyebrow text-muted">Your name *</span>
                    <input name="name" autoComplete="name" className={field} placeholder="Full name" aria-invalid={!!errors.name} />
                    {errors.name && <span className="mt-2 block text-[13px] text-black">{errors.name}</span>}
                  </label>
                  <label className="block">
                    <span className="eyebrow text-muted">Email *</span>
                    <input
                      name="email"
                      type="email"
                      autoComplete="email"
                      className={field}
                      placeholder="you@company.com"
                      aria-invalid={!!errors.email}
                    />
                    {errors.email && <span className="mt-2 block text-[13px] text-black">{errors.email}</span>}
                  </label>
                </div>

                <label className="block">
                  <span className="eyebrow text-muted">Company (optional)</span>
                  <input name="company" autoComplete="organization" className={field} placeholder="Company or project name" />
                </label>

                <fieldset>
                  <legend className="eyebrow text-muted">What do you need?</legend>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {contact.services.map((s) => (
                      <Chip key={s} on={services.includes(s)} onClick={() => toggle(s)}>
                        {s}
                      </Chip>
                    ))}
                  </div>
                </fieldset>

                <fieldset>
                  <legend className="eyebrow text-muted">When do you want to start?</legend>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {contact.timelines.map((t) => (
                      <Chip key={t} on={timeline === t} onClick={() => setTimeline(timeline === t ? "" : t)}>
                        {t}
                      </Chip>
                    ))}
                  </div>
                </fieldset>

                <label className="block">
                  <span className="eyebrow text-muted">Tell us about your project *</span>
                  <textarea
                    name="message"
                    rows={4}
                    className={`${field} resize-none`}
                    placeholder="Goals, timeline, links to anything we should see…"
                    aria-invalid={!!errors.message}
                  />
                  {errors.message && <span className="mt-2 block text-[13px] text-black">{errors.message}</span>}
                </label>

                {/* Honeypot: hidden from people, bots fill it */}
                <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />

                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="btn group inline-flex h-14 w-fit items-center gap-3 rounded-full bg-black pl-7 pr-2 text-[15px] font-medium text-white disabled:opacity-60"
                  >
                    <span className="btn-roll">
                      <span>{status === "sending" ? "Sending…" : "Send message"}</span>
                      <span aria-hidden>{status === "sending" ? "Sending…" : "Send message"}</span>
                    </span>
                    <span className="grid size-10 place-items-center rounded-full bg-white text-black">
                      <ArrowUpRight className="btn-arrow size-4" />
                    </span>
                  </button>
                  <p role="status" className="text-[14px] text-muted">
                    {status === "error" ? (
                      <span className="text-black">
                        {errorMsg} Please email or WhatsApp us instead.
                      </span>
                    ) : (
                      "We reply within one working day."
                    )}
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
