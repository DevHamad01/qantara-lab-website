"use client";

import { useEffect, useState } from "react";
import { WhatsAppIcon } from "@/components/ui/BrandIcon";
import { site } from "@/lib/data";

/** Floating WhatsApp button — appears after the first screen. Icon keeps WhatsApp's original green. */
export default function WhatsAppFab() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    // Show after the first screen; hide near the very bottom so it never covers the footer bar.
    const onScroll = () => {
      const y = window.scrollY;
      const nearBottom = y + window.innerHeight > document.documentElement.scrollHeight - 160;
      setShow(y > window.innerHeight * 0.6 && !nearBottom);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a
      href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(`Hi ${site.name}, I'd like to talk about a project.`)}`}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with us on WhatsApp"
      tabIndex={show ? 0 : -1}
      className={`group fixed bottom-5 right-5 z-40 flex h-14 items-center gap-0 overflow-hidden rounded-full border border-black/10 bg-white pl-4 pr-4 shadow-[0_10px_30px_-10px_rgb(0_0_0/0.35)] transition-[opacity,transform,gap] duration-500 ease-expo hover:gap-3 md:bottom-8 md:right-8 ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <WhatsAppIcon className="size-6 shrink-0" />
      <span className="max-w-0 overflow-hidden whitespace-nowrap text-[14px] font-medium text-black transition-[max-width] duration-500 ease-expo group-hover:max-w-40">
        Chat with us
      </span>
    </a>
  );
}
