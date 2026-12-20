import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Mockup from "@/components/ui/Mockup";
import type { Project } from "@/lib/data";

/** Grid card used on /work and for "more work" on case-study pages. */
export default function ProjectCard({ p, dark }: { p: Project; dark: boolean }) {
  return (
    <Link href={`/work/${p.slug}`} data-reveal className="group block">
      <div
        style={{ ["--mock-inv" as string]: dark ? "#000" : "#fff" }}
        className={`relative aspect-[4/3] overflow-hidden rounded-[28px] ${dark ? "bg-black text-white" : "border border-line bg-surface text-black"}`}
      >
        <div className="absolute inset-0 transition-transform duration-1000 ease-expo group-hover:scale-[1.04]">
          <Mockup kind={p.visual} />
        </div>
        <span className="absolute right-5 top-5 grid size-11 place-items-center rounded-full bg-white text-black opacity-0 transition-[opacity,transform] duration-500 ease-expo group-hover:rotate-45 group-hover:opacity-100">
          <ArrowUpRight className="size-5" />
        </span>
      </div>
      <div className="mt-5 flex items-start justify-between gap-6">
        <div>
          <h3 className="t-h3">{p.title}</h3>
          <p className="mt-1.5 text-[15px] text-muted">{p.category}</p>
        </div>
        <span className="eyebrow mt-2 text-muted">{p.year}</span>
      </div>
    </Link>
  );
}
