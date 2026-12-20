import Eyebrow from "@/components/ui/Eyebrow";
import { process } from "@/lib/data";

export default function Process() {
  return (
    <section id="process" data-theme="dark" className="section-y bg-black text-white">
      <div className="container-x">
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-3">
            <Eyebrow no="04">Process</Eyebrow>
          </div>
          <h2 data-split className="t-h2 max-w-[15ch] md:col-span-9">
            A simple process, <span className="serif">built</span> around you.
          </h2>
        </div>

        <div className="relative mt-20 md:mt-32">
          {/* progress line */}
          <div className="absolute left-[7px] top-0 h-full w-px bg-white/15 md:left-0 md:top-[7px] md:h-px md:w-full">
            <div data-progress className="hidden h-full w-full origin-left bg-white md:block" />
          </div>

          <ol className="grid gap-14 md:grid-cols-4 md:gap-8">
            {process.map((s) => (
              <li key={s.no} data-step className="relative pl-10 md:pl-0 md:pt-14">
                <span className="step-dot absolute left-0 top-1 size-[15px] rounded-full border border-white/40 bg-black md:top-0" />
                <span className="eyebrow text-white/50">Step {s.no}</span>
                <h3 className="t-h3 mt-4">{s.title}</h3>
                <p className="mt-4 max-w-[30ch] text-[16px] leading-relaxed text-white/60">{s.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
