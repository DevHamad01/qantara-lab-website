"use client";

export default function BackToTop({ children }: { children: React.ReactNode }) {
  return (
    <button
      onClick={() => (window.__lenis ? window.__lenis.scrollTo(0, { duration: 1.6 }) : window.scrollTo({ top: 0, behavior: "smooth" }))}
      className="group eyebrow inline-flex items-center gap-3 text-white/60 transition-colors hover:text-white"
    >
      {children}
    </button>
  );
}
