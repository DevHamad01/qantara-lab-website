import Eyebrow from "@/components/ui/Eyebrow";
import { manifesto } from "@/lib/data";

export default function Manifesto() {
  return (
    <section data-theme="light" className="bg-white pb-[clamp(96px,12vw,176px)]">
      <div className="container-x grid gap-10 md:grid-cols-12">
        <div className="md:col-span-3">
          <Eyebrow no="01">Manifesto</Eyebrow>
        </div>
        <p data-fill className="text-[clamp(28px,3.6vw,58px)] font-medium leading-[1.12] tracking-[-0.04em] md:col-span-9">
          {manifesto}
        </p>
      </div>
    </section>
  );
}
