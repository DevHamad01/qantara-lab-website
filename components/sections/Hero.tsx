import Button from "@/components/ui/Button";
import RichTitle from "@/components/ui/RichTitle";
import Stretch from "@/components/ui/Stretch";
import LiveClock from "@/components/ui/LiveClock";
import { hero, site } from "@/lib/data";

export default function Hero() {
  return (
    <section id="top" data-theme="dark" className="relative overflow-hidden bg-black text-white">
      {/* faint masked grid */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] [background-size:88px_88px] [mask-image:radial-gradient(ellipse_at_50%_30%,#000_20%,transparent_70%)]"
      />

      <div className="container-x relative pt-36 md:pt-44">
        <div className="flex flex-col-reverse gap-10 lg:flex-row lg:items-start lg:justify-between">
          <h1 data-split className="t-hero max-w-[14ch]">
            <RichTitle text={hero.title} />
          </h1>

          {/* Status card: availability + live Pakistan time */}
          <div data-reveal className="flex shrink-0 flex-col gap-3 lg:mt-3 lg:items-end">
            <span className="inline-flex w-fit items-center gap-2.5 rounded-full border border-white/15 py-2 pl-3 pr-4 text-[13px] text-white/80">
              <span className="relative flex size-2">
                <span className="absolute inset-0 animate-ping rounded-full bg-white/60" />
                <span className="relative size-2 rounded-full bg-white" />
              </span>
              {site.available}
            </span>
            <span className="eyebrow hidden text-white/45 lg:block">
              {site.city}, PK — <LiveClock />
            </span>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-8 md:mt-14 md:flex-row md:items-end md:justify-between">
          <p data-reveal className="lead max-w-[46ch] text-white/60">
            {hero.lead}
          </p>
          <div data-reveal className="flex flex-wrap gap-3">
            <Button href="#work" variant="light">See our work</Button>
          </div>
        </div>
      </div>

      {/* Full wordmark. It starts in the lower part of the first screen; scrolling reveals the rest. */}
      <div className="container-x relative mt-14 pb-5 md:mt-16 md:pb-8">
        <Stretch chars className="text-white">QANTARA</Stretch>
      </div>
    </section>
  );
}
