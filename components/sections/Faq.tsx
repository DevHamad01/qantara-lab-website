"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import Eyebrow from "@/components/ui/Eyebrow";
import { faq } from "@/lib/data";

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" data-theme="dark" className="section-y bg-black text-white">
      <div className="container-x grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Eyebrow no="07">FAQ</Eyebrow>
          <h2 data-split className="t-h2 mt-8 max-w-[10ch]">
            Questions, <span className="serif">answered.</span>
          </h2>
        </div>

        <ul className="border-t border-line-d lg:col-span-8">
          {faq.map((f, i) => {
            const isOpen = open === i;
            return (
              <li key={f.q} data-reveal className={`border-b border-line-d ${isOpen ? "is-open" : ""}`}>
                <h3>
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-${i}`}
                    className="flex w-full items-center justify-between gap-6 py-7 text-left"
                  >
                    <span
                      className={`text-[clamp(19px,1.7vw,24px)] font-medium tracking-[-0.03em] transition-opacity duration-500 ${
                        isOpen ? "opacity-100" : "opacity-70 hover:opacity-100"
                      }`}
                    >
                      {f.q}
                    </span>
                    <span
                      className={`grid size-10 shrink-0 place-items-center rounded-full border transition-[transform,background-color,color] duration-700 ease-expo ${
                        isOpen ? "rotate-45 border-white bg-white text-black" : "border-white/20"
                      }`}
                    >
                      <Plus className="size-4" />
                    </span>
                  </button>
                </h3>
                <div id={`faq-${i}`} className="acc-body">
                  <div className="overflow-hidden">
                    <p className="max-w-[60ch] pb-8 pr-16 text-[17px] leading-relaxed text-white/60">{f.a}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
