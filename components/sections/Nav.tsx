"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import Logo from "@/components/ui/Logo";
import Button from "@/components/ui/Button";
import HashLink from "@/components/ui/HashLink";
import { nav, site } from "@/lib/data";

/**
 * Floating glass pill.
 * - Switches dark/light based on the [data-theme] element under it.
 * - Highlights the link of the section in view (home page).
 * - Mobile menu traps focus and closes on Escape.
 */
export default function Nav() {
  const pathname = usePathname();
  const [dark, setDark] = useState(true);
  const [active, setActive] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const openBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const check = () => {
      const probe = 40;
      // Reverse order so a nested themed element (e.g. the white CTA panel) wins over its section.
      const themed = [...document.querySelectorAll<HTMLElement>("[data-theme]")].reverse();
      for (const s of themed) {
        const r = s.getBoundingClientRect();
        if (r.top <= probe && r.bottom > probe) {
          setDark(s.dataset.theme === "dark");
          break;
        }
      }

      // Active section: the nav section crossing 40% of the viewport height.
      const line = window.innerHeight * 0.4;
      let current: string | null = null;
      for (const { id } of nav) {
        const el = document.getElementById(id);
        if (!el) continue;
        const r = el.getBoundingClientRect();
        if (r.top <= line && r.bottom > line) current = id;
      }
      setActive(current);
    };
    check();
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => {
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, [pathname]);

  // Lock scroll while the mobile menu is open
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    if (open) window.__lenis?.stop();
    else window.__lenis?.start();
  }, [open]);

  // Focus trap + Escape for the mobile menu
  useEffect(() => {
    if (!open) return;
    const menu = menuRef.current;
    const focusables = () => [...(menu?.querySelectorAll<HTMLElement>("a, button") ?? [])];
    // Wait a frame so the menu is visible before moving focus into it.
    const raf = requestAnimationFrame(() => focusables()[0]?.focus());

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        return;
      }
      if (e.key !== "Tab") return;
      const items = focusables();
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last?.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    const trigger = openBtn.current;
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("keydown", onKey);
      trigger?.focus();
    };
  }, [open]);

  const tone = dark ? "bg-black/80 text-white border-white/10" : "bg-white/85 text-black border-black/8";

  return (
    <>
      <header className="fixed inset-x-0 top-4 z-50 px-4">
        <nav
          aria-label="Main"
          className={`mx-auto flex h-16 max-w-[1120px] items-center justify-between rounded-full border pl-6 pr-2 backdrop-blur-xl backdrop-saturate-150 transition-colors duration-500 ${tone}`}
        >
          <HashLink id="top" aria-label={`${site.name} home`}>
            <Logo />
          </HashLink>

          <ul className="hidden items-center gap-1 md:flex">
            {nav.map((l) => {
              const on = active === l.id;
              return (
                <li key={l.id}>
                  <HashLink
                    id={l.id}
                    aria-current={on ? "true" : undefined}
                    className={`flex items-center gap-2 rounded-full px-4 py-2 text-[14px] tracking-[-0.01em] transition-opacity duration-300 hover:opacity-100 ${
                      on ? "opacity-100" : "opacity-60"
                    }`}
                  >
                    <span
                      aria-hidden
                      className={`size-1.5 rounded-full bg-current transition-[transform,opacity,margin] duration-500 ease-expo ${
                        on ? "scale-100 opacity-100" : "-ml-3.5 scale-0 opacity-0"
                      }`}
                    />
                    {l.label}
                  </HashLink>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <Button href="/#contact" variant={dark ? "light" : "dark"} className="!hidden !h-12 sm:!inline-flex">
              Start a project
            </Button>
            <button
              ref={openBtn}
              onClick={() => setOpen(true)}
              className="grid size-12 place-items-center rounded-full md:hidden"
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              <Menu className="size-5" />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        ref={menuRef}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        className={`fixed inset-0 z-[70] flex flex-col bg-black px-6 pb-10 pt-6 text-white transition-[opacity,visibility] duration-500 md:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <div className="flex items-center justify-between">
          <Logo />
          <button onClick={() => setOpen(false)} className="grid size-12 place-items-center" aria-label="Close menu">
            <X className="size-6" />
          </button>
        </div>
        <ul className="mt-16 space-y-2">
          {[...nav, { label: "Contact", href: "/#contact", id: "contact" }].map((l) => (
            <li key={l.id}>
              <HashLink id={l.id} onClick={() => setOpen(false)} className="block text-5xl font-semibold tracking-[-0.05em]">
                {l.label}
              </HashLink>
            </li>
          ))}
        </ul>
        <a href={`mailto:${site.email}`} className="eyebrow mt-auto opacity-60">
          {site.email}
        </a>
      </div>
    </>
  );
}
