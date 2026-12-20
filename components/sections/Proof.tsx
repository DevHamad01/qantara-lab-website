import Image from "next/image";
import { Quote } from "lucide-react";
import Eyebrow from "@/components/ui/Eyebrow";
import { stats, testimonials } from "@/lib/data";

/** Numbers + testimonials bento. Follows the white "Who we are" section, so it has no top padding. */
export default function Proof() {
  return (
    <section data-theme="light" className="bg-white pb-[clamp(96px,12vw,176px)]">
      <div className="container-x">
        <div className="grid gap-8 border-t border-line pt-[clamp(72px,9vw,128px)] md:grid-cols-12">
          <div className="md:col-span-3">
            <Eyebrow no="06">Proof</Eyebrow>
          </div>
          <h2 data-split className="t-h2 max-w-[14ch] md:col-span-9">
            Trusted by teams who <span className="serif">ship.</span>
          </h2>
        </div>

        <div className="mt-20 grid gap-4 md:mt-28 md:grid-cols-6">
          {stats.map((s, i) => (
            <div key={s.label} data-reveal className="flex flex-col gap-10 rounded-[28px] bg-surface p-8 md:col-span-2">
              <div className="flex items-center justify-between">
                <span className="eyebrow text-muted">{s.label}</span>
                <span className="eyebrow text-muted">0{i + 1}</span>
              </div>
              <p className="text-[clamp(64px,7vw,112px)] font-semibold leading-none tracking-[-0.06em]">
                <span data-counter={s.value}>0</span>
                {s.suffix}
              </p>
              <p className="border-t border-black/10 pt-5 text-[15px] leading-relaxed text-muted">{s.note}</p>
            </div>
          ))}

          {testimonials.map((t, i) => (
            <figure
              key={t.name}
              data-reveal
              className={`flex flex-col justify-between gap-12 rounded-[28px] p-8 md:col-span-3 md:p-10 ${
                i === 0 ? "bg-black text-white" : "border border-line"
              }`}
            >
              <Quote className="size-8 opacity-40" />
              <blockquote className="text-[clamp(20px,1.8vw,27px)] font-medium leading-[1.3] tracking-[-0.03em]">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="flex items-center gap-4">
                <span
                  className={`relative grid size-12 place-items-center overflow-hidden rounded-full text-[15px] font-semibold ${
                    i === 0 ? "bg-white text-black" : "bg-black text-white"
                  }`}
                >
                  {t.photo ? (
                    <Image src={t.photo} alt="" fill sizes="48px" className="object-cover grayscale" />
                  ) : (
                    t.name
                      .split(" ")
                      .map((w) => w[0])
                      .join("")
                  )}
                </span>
                <span>
                  <span className="block font-semibold tracking-[-0.02em]">{t.name}</span>
                  <span className="block text-[14px] opacity-60">{t.role}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
