import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Eyebrow from "@/components/ui/Eyebrow";
import Button from "@/components/ui/Button";
import Mockup from "@/components/ui/Mockup";
import { work } from "@/lib/data";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return work.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = work.find((w) => w.slug === slug);
  if (!p) return {};
  return {
    title: `${p.title} — ${p.category}`,
    description: p.summary,
    alternates: { canonical: `/work/${p.slug}` },
    openGraph: { title: `${p.title} — Qantara Lab`, description: p.summary },
  };
}

export default async function CaseStudy({ params }: Props) {
  const { slug } = await params;
  const index = work.findIndex((w) => w.slug === slug);
  if (index === -1) notFound();
  const p = work[index];
  const next = work[(index + 1) % work.length];

  const meta = [
    { label: "Client", value: p.client },
    { label: "Services", value: p.services.join(", ") },
    { label: "Duration", value: p.duration },
    { label: "Year", value: p.year },
  ];

  return (
    <main>
      {/* Intro */}
      <section data-theme="dark" className="bg-black pb-16 pt-36 text-white md:pt-44">
        <div className="container-x">
          <Link
            href="/work"
            className="eyebrow inline-flex items-center gap-2 text-white/60 transition-colors hover:text-white"
          >
            <ArrowLeft className="size-3.5" /> All work
          </Link>
          <p data-reveal className="eyebrow mt-12 text-white/50">
            {p.category} — {p.year}
          </p>
          <h1 data-split className="t-hero mt-6 max-w-[14ch]">
            {p.title}
          </h1>
          <p data-reveal className="lead mt-8 max-w-[52ch] text-white/60">
            {p.summary}
          </p>

          <dl className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-[28px] border border-line-d bg-line-d md:grid-cols-4">
            {meta.map((m) => (
              <div key={m.label} className="bg-black p-6 md:p-8">
                <dt className="eyebrow text-white/40">{m.label}</dt>
                <dd className="mt-3 text-[16px] leading-snug tracking-[-0.01em]">{m.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Hero visual */}
      <section data-theme="dark" className="bg-black pb-24">
        <div className="container-x">
          <div
            data-scale-in
            style={{ ["--mock-inv" as string]: "#1d1d1f" }}
            className="relative aspect-[4/3] overflow-hidden rounded-[40px] bg-ink-2 text-white md:aspect-[16/8]"
          >
            <Mockup kind={p.visual} />
          </div>
        </div>
      </section>

      {/* Challenge / solution */}
      <section data-theme="light" className="section-y bg-white">
        <div className="container-x grid gap-16 md:grid-cols-2">
          <div>
            <Eyebrow no="01">The challenge</Eyebrow>
            <p data-reveal className="mt-8 text-[clamp(22px,2.2vw,32px)] font-medium leading-[1.25] tracking-[-0.03em]">
              {p.challenge}
            </p>
          </div>
          <div>
            <Eyebrow no="02">What we did</Eyebrow>
            <p data-reveal className="mt-8 text-[clamp(22px,2.2vw,32px)] font-medium leading-[1.25] tracking-[-0.03em]">
              {p.solution}
            </p>
          </div>
        </div>

        <div className="container-x mt-24">
          <Eyebrow no="03">Highlights</Eyebrow>
          <ol className="mt-8 border-t border-line">
            {p.highlights.map((h, i) => (
              <li key={h} data-reveal className="flex items-baseline gap-6 border-b border-line py-6 md:gap-10">
                <span className="eyebrow w-8 text-muted">0{i + 1}</span>
                <span className="t-h3">{h}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="container-x mt-24">
          <Eyebrow no="04">Results</Eyebrow>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {p.results.map((r) => (
              <div key={r.label} data-reveal className="rounded-[28px] bg-surface p-8">
                <p className="text-[clamp(56px,6vw,96px)] font-semibold leading-none tracking-[-0.06em]">{r.value}</p>
                <p className="mt-6 border-t border-black/10 pt-5 text-[15px] text-muted">{r.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Gallery placeholders — replace with real screenshots */}
        <div className="container-x mt-24 grid gap-4 md:grid-cols-2">
          {[true, false].map((dark) => (
            <div
              key={String(dark)}
              data-reveal
              style={{ ["--mock-inv" as string]: dark ? "#000" : "#fff" }}
              className={`relative aspect-[4/3] overflow-hidden rounded-[28px] ${dark ? "bg-black text-white" : "border border-line bg-surface text-black"}`}
            >
              <Mockup kind={p.visual} />
            </div>
          ))}
        </div>

        <div className="container-x mt-16 flex flex-wrap items-center gap-2">
          <span className="eyebrow mr-2 text-muted">Built with</span>
          {p.tags.map((t) => (
            <span key={t} className="rounded-full border border-line px-3.5 py-1.5 text-[13px]">
              {t}
            </span>
          ))}
        </div>
      </section>

      {/* Next project */}
      <section data-theme="dark" className="bg-black text-white">
        <Link href={`/work/${next.slug}`} className="group block">
          <div className="container-x flex flex-col gap-6 py-24 md:flex-row md:items-end md:justify-between md:py-32">
            <div>
              <p className="eyebrow text-white/50">Next project</p>
              <p className="t-hero mt-6 transition-opacity duration-500 group-hover:opacity-70">{next.title}</p>
            </div>
            <span className="grid size-20 shrink-0 place-items-center rounded-full bg-white text-black transition-transform duration-700 ease-expo group-hover:rotate-45">
              <ArrowUpRight className="size-8" />
            </span>
          </div>
        </Link>
        <div className="container-x flex flex-col items-start justify-between gap-6 border-t border-line-d py-12 md:flex-row md:items-center">
          <p className="t-h3 max-w-[24ch]">Want results like these for your product?</p>
          <Button href="/#contact" variant="light">Start a project</Button>
        </div>
      </section>
    </main>
  );
}
