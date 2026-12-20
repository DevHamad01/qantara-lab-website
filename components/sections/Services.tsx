"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import Eyebrow from "@/components/ui/Eyebrow";
import Mockup from "@/components/ui/Mockup";
import { services } from "@/lib/data";

export default function Services() {
  const [active, setActive] = useState(0);
  const current = services[active];

  return (
    <section id="services" data-theme="dark" className="section-y bg-black text-white">
      <div className="container-x">
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-3">
            <Eyebrow no="02">Services</Eyebrow>
          </div>
          <h2 data-split className="t-h2 max-w-[16ch] md:col-span-9">
            Everything you need to go from idea to <span className="serif">launch.</span>
          </h2>
        </div>

        <div className="mt-20 grid gap-10 md:mt-28 lg:grid-cols-12">
          {/* Accordion list */}
          <ul className="border-t border-line-d lg:col-span-7">
            {services.map((s, i) => (
              <li key={s.no} data-reveal className={`border-b border-line-d ${i === active ? "is-open" : ""}`}>
                <button
                  onClick={() => setActive(i)}
                  onMouseEnter={() => setActive(i)}
                  aria-expanded={i === active}
                  aria-controls={`service-${s.no}`}
                  className="flex w-full items-center gap-6 py-7 text-left md:py-9"
                >
                  <span className="eyebrow w-8 text-white/40">{s.no}</span>
                  <span
                    className={`t-h3 flex-1 transition-opacity duration-700 ease-expo ${
                      i === active ? "opacity-100" : "opacity-40"
                    }`}
                  >
                    {s.title}
                  </span>
                  <Plus
                    className={`size-5 shrink-0 transition-transform duration-700 ease-expo ${i === active ? "rotate-45" : ""}`}
                  />
                </button>
                <div id={`service-${s.no}`} className="acc-body">
                  <div className="overflow-hidden">
                    <div className="pb-9 pl-14">
                      <p className="max-w-[48ch] text-[17px] leading-relaxed text-white/60">{s.desc}</p>
                      <ul className="mt-6 flex flex-wrap gap-2">
                        {s.tags.map((t) => (
                          <li key={t} className="rounded-full border border-line-d px-3.5 py-1.5 text-[13px] text-white/75">
                            {t}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          {/* Sticky preview panel (placeholder visual until real imagery is added) */}
          <div className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-28 aspect-[4/5] overflow-hidden rounded-[28px] border border-line-d bg-ink-2">
              <div
                aria-hidden
                className="absolute inset-0 opacity-[0.08] [background-image:linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] [background-size:40px_40px]"
              />
              <div
                key={active}
                style={{ ["--mock-inv" as string]: "#1d1d1f" }}
                className="absolute inset-0 flex flex-col animate-[fadeUp_.8s_var(--ease-expo)]"
              >
                <div className="flex items-center justify-between p-8">
                  <span className="eyebrow text-white/50">
                    {current.no} / {String(services.length).padStart(2, "0")}
                  </span>
                  <span className="eyebrow text-white/50">{current.title}</span>
                </div>
                <div className="relative flex-1 text-white">
                  <Mockup kind={current.visual} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
