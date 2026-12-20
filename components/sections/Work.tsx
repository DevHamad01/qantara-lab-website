import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Eyebrow from "@/components/ui/Eyebrow";
import Button from "@/components/ui/Button";
import Mockup from "@/components/ui/Mockup";
import { work } from "@/lib/data";

export default function Work() {
  return (
    <section id="work" data-theme="light" className="section-y bg-white">
      <div className="container-x">
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-3">
            <Eyebrow no="03">Selected work</Eyebrow>
          </div>
          <div className="flex flex-col gap-8 md:col-span-9 md:flex-row md:items-end md:justify-between">
            <h2 data-split className="t-h2 max-w-[13ch]">
              Work we&apos;re <span className="serif">proud</span> of.
            </h2>
            <div data-reveal>
              <Button href="/work" variant="outline-dark">All projects</Button>
            </div>
          </div>
        </div>

        <div className="mt-20 space-y-6 md:mt-28">
          {work.map((p, i) => {
            const dark = i % 2 === 0;
            return (
              <article
                key={p.slug}
                data-stack
                style={{ top: `${96 + i * 20}px`, ["--mock-inv" as string]: dark ? "#000" : "#fff" }}
                className={`group relative grid min-h-[78svh] origin-top overflow-hidden rounded-[40px] md:sticky md:grid-cols-12 ${
                  dark ? "bg-black text-white" : "border border-line bg-surface text-black"
                }`}
              >
                <div className="flex flex-col justify-between gap-10 p-8 md:col-span-5 md:p-12">
                  <div className="flex items-center justify-between">
                    <span className="eyebrow opacity-50">
                      {String(i + 1).padStart(2, "0")} — {p.category}
                    </span>
                    <span className="eyebrow opacity-50">{p.year}</span>
                  </div>
                  <div>
                    <h3 className="text-[clamp(36px,4.4vw,72px)] font-semibold leading-[0.95] tracking-[-0.05em]">{p.title}</h3>
                    <p className="mt-5 max-w-[38ch] text-[17px] leading-relaxed opacity-60">{p.summary}</p>
                    <ul className="mt-7 flex flex-wrap gap-2">
                      {p.tags.map((t) => (
                        <li key={t} className="rounded-full border border-current/20 px-3.5 py-1.5 text-[13px] opacity-80">
                          {t}
                        </li>
                      ))}
                    </ul>
                  </div>
                  {/* Stretched link: the whole card is clickable */}
                  <Link
                    href={`/work/${p.slug}`}
                    className="inline-flex items-center gap-2 text-[15px] font-medium after:absolute after:inset-0 after:content-['']"
                  >
                    View case study
                    <ArrowUpRight className="size-4 transition-transform duration-500 ease-expo group-hover:rotate-45" />
                  </Link>
                </div>
                <div className={`relative min-h-[320px] md:col-span-7 ${dark ? "bg-ink-2" : "bg-white"}`}>
                  <div className="absolute inset-0 transition-transform duration-1000 ease-expo group-hover:scale-[1.03]">
                    <Mockup kind={p.visual} />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
