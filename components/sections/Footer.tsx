import { ArrowUp } from "lucide-react";
import Logo from "@/components/ui/Logo";
import Stretch from "@/components/ui/Stretch";
import HashLink from "@/components/ui/HashLink";
import LiveClock from "@/components/ui/LiveClock";
import BackToTop from "@/components/ui/BackToTop";
import { nav, site, socials } from "@/lib/data";

export default function Footer() {
  return (
    <footer data-theme="dark" className="overflow-hidden bg-black text-white">
      <div className="container-x grid gap-12 border-t border-line-d pt-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <Logo />
          <p className="mt-6 max-w-[34ch] text-[16px] leading-relaxed text-white/60">
            {site.tagline} building websites, apps and AI automation from {site.location}, for clients worldwide.
          </p>
          <p className="eyebrow mt-8 flex items-center gap-2 text-white/50">
            <span className="size-1.5 animate-pulse rounded-full bg-white" />
            {site.city}, PK — <LiveClock seconds />
          </p>
        </div>
        <div className="md:col-span-2">
          <p className="eyebrow text-white/40">Explore</p>
          <ul className="mt-5 space-y-3">
            {nav.map((l) => (
              <li key={l.id}>
                <HashLink id={l.id} className="text-white/75 transition-colors hover:text-white">
                  {l.label}
                </HashLink>
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-2">
          <p className="eyebrow text-white/40">Social</p>
          <ul className="mt-5 space-y-3">
            {socials.map((l) => (
              <li key={l.label}>
                <a href={l.href} target="_blank" rel="noreferrer" className="text-white/75 transition-colors hover:text-white">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-3">
          <p className="eyebrow text-white/40">Contact</p>
          <ul className="mt-5 space-y-3 text-white/75">
            <li>
              <a href={`mailto:${site.email}`} className="transition-colors hover:text-white">{site.email}</a>
            </li>
            <li>
              <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noreferrer" className="transition-colors hover:text-white">
                {site.phone}
              </a>
            </li>
            <li>{site.location}</li>
          </ul>
        </div>
      </div>

      <div className="container-x mt-20 [mask-image:linear-gradient(to_bottom,#000_55%,transparent)]">
        <Stretch chars>QANTARA LAB</Stretch>
      </div>

      <div className="container-x flex flex-col items-start justify-between gap-4 border-t border-line-d py-6 text-[13px] text-white/40 md:flex-row md:items-center">
        <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
        <BackToTop>
          Back to top
          <span className="grid size-9 place-items-center rounded-full border border-white/20 transition-colors group-hover:border-white group-hover:bg-white group-hover:text-black">
            <ArrowUp className="size-4 transition-transform duration-500 ease-expo group-hover:-translate-y-0.5" />
          </span>
        </BackToTop>
      </div>
    </footer>
  );
}
