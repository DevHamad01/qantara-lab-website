import Eyebrow from "@/components/ui/Eyebrow";
import RichTitle from "@/components/ui/RichTitle";
import { about, site } from "@/lib/data";

/** "Who we are": story and values. */
export default function About() {
  return (
    <section id="about" data-theme="light" className="bg-white pb-[clamp(72px,9vw,128px)] pt-[clamp(96px,12vw,176px)]">
      <div className="container-x">
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-3">
            <Eyebrow no="05">Who we are</Eyebrow>
          </div>
          <div className="md:col-span-9">
            <h2 data-split className="t-h2 max-w-[15ch]">
              <RichTitle text={about.title} />
            </h2>
            <p data-reveal className="lead mt-8 max-w-[52ch] text-muted">
              {about.story}
            </p>
          </div>
        </div>

        {/* Values */}
        <ul className="mt-16 grid gap-px overflow-hidden rounded-[28px] border border-line bg-line md:mt-24 md:grid-cols-3">
          {about.values.map((v, i) => (
            <li key={v.title} className="bg-white p-8 md:p-10">
              <div data-reveal>
                <span className="eyebrow text-muted">0{i + 1}</span>
                <h3 className="t-h3 mt-6">{v.title}</h3>
                <p className="mt-3 max-w-[32ch] text-[16px] leading-relaxed text-muted">{v.desc}</p>
              </div>
            </li>
          ))}
        </ul>

        <p data-reveal className="eyebrow mt-12 text-muted">
          Based in {site.location} — working with teams worldwide
        </p>
      </div>
    </section>
  );
}
