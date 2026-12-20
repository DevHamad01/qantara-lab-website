import type { Metadata } from "next";
import Eyebrow from "@/components/ui/Eyebrow";
import Button from "@/components/ui/Button";
import ProjectCard from "@/components/ui/ProjectCard";
import { work } from "@/lib/data";

export const metadata: Metadata = {
  title: "Work",
  description: "Selected websites, mobile apps, dashboards and AI automation built by Qantara Lab.",
  alternates: { canonical: "/work" },
};

export default function WorkIndex() {
  return (
    <main>
      <section data-theme="dark" className="bg-black pb-20 pt-40 text-white md:pb-28 md:pt-48">
        <div className="container-x">
          <Eyebrow>All work</Eyebrow>
          <h1 data-split className="t-hero mt-8 max-w-[12ch]">
            Selected <span className="serif">work.</span>
          </h1>
          <p data-reveal className="lead mt-8 max-w-[48ch] text-white/60">
            A few of the products we&apos;ve designed and built: websites, apps, dashboards and automation for teams in
            Pakistan and abroad.
          </p>
        </div>
      </section>

      <section data-theme="light" className="section-y bg-white">
        <div className="container-x grid gap-x-6 gap-y-16 md:grid-cols-2">
          {work.map((p, i) => (
            <ProjectCard key={p.slug} p={p} dark={i % 3 === 0} />
          ))}
        </div>
        <div className="container-x mt-24 flex flex-col items-start justify-between gap-8 border-t border-line pt-12 md:flex-row md:items-center">
          <p className="t-h3 max-w-[22ch]">Have a project in mind? Let&apos;s talk about it.</p>
          <Button href="/#contact" variant="dark">Start a project</Button>
        </div>
      </section>
    </main>
  );
}
