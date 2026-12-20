import { contact, site } from "../../lib/data";

/*
  Contact form endpoint at POST /api/contact. Runs as a Cloudflare Pages Function,
  and on Cloudflare Workers through worker/index.ts.
  (The site itself is a static export, so this lives outside the Next.js app.)

  Sends the enquiry by email through Resend (https://resend.com). Set these in
  Cloudflare → your Worker or Pages project → Settings → Variables and Secrets:
    RESEND_API_KEY      — API key (add it as a Secret)
    CONTACT_TO_EMAIL    — where enquiries go (e.g. hello@qantaralab.com)
    CONTACT_FROM_EMAIL  — verified sender, e.g. "Qantara Lab <website@qantaralab.com>"
*/

export type Env = {
  RESEND_API_KEY?: string;
  CONTACT_TO_EMAIL?: string;
  CONTACT_FROM_EMAIL?: string;
};

type Payload = {
  name?: unknown;
  email?: unknown;
  company?: unknown;
  services?: unknown;
  timeline?: unknown;
  message?: unknown;
  website?: unknown; // honeypot — real users never fill this
};

const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { "Content-Type": "application/json" } });

export const onRequestPost = async ({ request, env }: { request: Request; env: Env }) => {
  let body: Payload;
  try {
    body = await request.json();
  } catch {
    return json({ ok: false, error: "Invalid request." }, 400);
  }

  // Bots fill every field; quietly accept and drop.
  if (str(body.website, 200)) return json({ ok: true });

  const name = str(body.name, 100);
  const email = str(body.email, 200);
  const company = str(body.company, 120);
  const message = str(body.message, 5000);
  const timeline = contact.timelines.includes(str(body.timeline, 60)) ? str(body.timeline, 60) : "";
  const services = Array.isArray(body.services)
    ? body.services.filter((s): s is string => typeof s === "string" && contact.services.includes(s))
    : [];

  const errors: Record<string, string> = {};
  if (!name) errors.name = "Please tell us your name.";
  if (!EMAIL.test(email)) errors.email = "Please enter a valid email address.";
  if (message.length < 10) errors.message = "Please add a few words about your project.";
  if (Object.keys(errors).length) return json({ ok: false, errors }, 422);

  const lines = [`Name: ${name}`, `Email: ${email}`];
  if (company) lines.push(`Company: ${company}`);
  if (services.length) lines.push(`Needs: ${services.join(", ")}`);
  if (timeline) lines.push(`Timeline: ${timeline}`);
  const text = [...lines, "", message].join("\n");

  if (!env.RESEND_API_KEY) {
    console.error("[contact] RESEND_API_KEY is not set; enquiry could not be delivered.");
    return json({ ok: false, error: "Sending is not set up yet." }, 503);
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: env.CONTACT_FROM_EMAIL || `${site.name} <onboarding@resend.dev>`,
      to: [env.CONTACT_TO_EMAIL || site.email],
      reply_to: email,
      subject: `New project enquiry — ${name}${company ? ` (${company})` : ""}`,
      text,
    }),
  });

  if (!res.ok) {
    console.error("[contact] Resend error", res.status, await res.text().catch(() => ""));
    return json({ ok: false, error: "Could not send right now." }, 502);
  }
  return json({ ok: true });
};
