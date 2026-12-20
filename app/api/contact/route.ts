import { NextResponse } from "next/server";
import { contact, site } from "@/lib/data";

/*
  Contact form endpoint.
  Sends the enquiry by email through Resend (https://resend.com) when these env vars are set:
    RESEND_API_KEY      — API key
    CONTACT_TO_EMAIL    — where enquiries go (e.g. hello@qantaralab.com)
    CONTACT_FROM_EMAIL  — verified sender, e.g. "Qantara Lab <website@qantaralab.com>"
  In development without a key, the enquiry is logged to the server console instead.
*/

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

export async function POST(req: Request) {
  let body: Payload;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  // Bots fill every field; quietly accept and drop.
  if (str(body.website, 200)) return NextResponse.json({ ok: true });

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
  if (Object.keys(errors).length) return NextResponse.json({ ok: false, errors }, { status: 422 });

  const lines = [`Name: ${name}`, `Email: ${email}`];
  if (company) lines.push(`Company: ${company}`);
  if (services.length) lines.push(`Needs: ${services.join(", ")}`);
  if (timeline) lines.push(`Timeline: ${timeline}`);
  const text = [...lines, "", message].join("\n");

  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL || site.email;

  if (!key) {
    if (process.env.NODE_ENV !== "production") {
      console.log("\n[contact] New enquiry (email not configured):\n" + text + "\n");
      return NextResponse.json({ ok: true });
    }
    console.error("[contact] RESEND_API_KEY is not set; enquiry could not be delivered.");
    return NextResponse.json({ ok: false, error: "Sending is not set up yet." }, { status: 503 });
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM_EMAIL || `${site.name} <onboarding@resend.dev>`,
      to: [to],
      reply_to: email,
      subject: `New project enquiry — ${name}${company ? ` (${company})` : ""}`,
      text,
    }),
  });

  if (!res.ok) {
    console.error("[contact] Resend error", res.status, await res.text().catch(() => ""));
    return NextResponse.json({ ok: false, error: "Could not send right now." }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
