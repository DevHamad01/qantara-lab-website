"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { gsap, ScrollTrigger, SplitText, MQ, prefersReducedMotion } from "@/lib/gsap";

/**
 * One motion layer for the whole page, driven by data attributes:
 *  data-split        → headline lines rise out of a mask
 *  data-chars        → letters rise one by one (giant wordmarks)
 *  data-reveal       → blur + rise in
 *  data-fill         → words fill from faint to full as you scroll
 *  data-speed="0.2"  → scroll parallax
 *  data-counter      → number counts up
 *  data-stack        → sticky cards shrink as the next one arrives
 *  data-progress / data-step → process line + active steps
 *  data-scale-in     → panel scales up and rounds less as it enters
 */
export default function Motion() {
  // Lives in the root layout: re-runs on every route change so new pages animate too.
  const pathname = usePathname();

  useEffect(() => {
    const show = "[data-reveal],[data-split],[data-chars]";

    if (prefersReducedMotion()) {
      gsap.set(show, { visibility: "visible" });
      document.querySelectorAll<HTMLElement>("[data-counter]").forEach((el) => {
        el.textContent = el.dataset.counter ?? el.textContent;
      });
      return;
    }

    let ctx: gsap.Context | undefined;
    let mm: gsap.MatchMedia | undefined;
    let cancelled = false;

    document.fonts.ready.then(() => {
      if (cancelled) return;

      ctx = gsap.context(() => {
        // Lines rise out of a mask
        gsap.utils.toArray<HTMLElement>("[data-split]").forEach((el) => {
          const split = SplitText.create(el, { type: "lines", mask: "lines", linesClass: "split-line" });
          gsap.set(el, { visibility: "visible" });
          gsap.from(split.lines, {
            yPercent: 110,
            rotate: 2,
            duration: 1.4,
            stagger: 0.09,
            delay: Number(el.dataset.delay ?? 0),
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          });
        });

        // Giant wordmarks: letters rise one by one
        gsap.utils.toArray<HTMLElement>("[data-chars]").forEach((el) => {
          const split = SplitText.create(el, { type: "chars", mask: "chars" });
          gsap.set(el, { visibility: "visible" });
          gsap.from(split.chars, {
            yPercent: 105,
            duration: 1.5,
            stagger: 0.045,
            delay: 0.2,
            scrollTrigger: { trigger: el, start: "top bottom", once: true },
          });
        });

        // Wordmarks were re-measured after splitting into letters
        window.dispatchEvent(new Event("stretch:fit"));

        // Blur + rise, batched so groups stagger together
        ScrollTrigger.batch("[data-reveal]", {
          start: "top 90%",
          once: true,
          onEnter: (els) =>
            gsap.fromTo(
              els,
              { autoAlpha: 0, y: 36, filter: "blur(10px)" },
              { autoAlpha: 1, y: 0, filter: "blur(0px)", duration: 1.3, stagger: 0.08, clearProps: "filter" },
            ),
        });

        // Words fill from faint to full on scroll
        gsap.utils.toArray<HTMLElement>("[data-fill]").forEach((el) => {
          const split = SplitText.create(el, { type: "words" });
          gsap.fromTo(
            split.words,
            { opacity: 0.14 },
            {
              opacity: 1,
              ease: "none",
              stagger: 0.1,
              scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 45%", scrub: true },
            },
          );
        });

        // Count-up numbers
        gsap.utils.toArray<HTMLElement>("[data-counter]").forEach((el) => {
          const target = Number(el.dataset.counter);
          const obj = { v: 0 };
          gsap.to(obj, {
            v: target,
            duration: 2.2,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 90%", once: true },
            onUpdate: () => (el.textContent = String(Math.round(obj.v))),
          });
        });

        // Process: progress line + active steps
        const line = document.querySelector<HTMLElement>("[data-progress]");
        if (line) {
          gsap.fromTo(
            line,
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: "none",
              scrollTrigger: { trigger: line.closest("section"), start: "top 60%", end: "bottom 80%", scrub: true },
            },
          );
        }
        gsap.utils.toArray<HTMLElement>("[data-step]").forEach((step) => {
          ScrollTrigger.create({
            trigger: step,
            start: "top 70%",
            onEnter: () => step.classList.add("is-active"),
            onLeaveBack: () => step.classList.remove("is-active"),
          });
        });
      });

      // Heavier, scrubbed effects only on desktop
      mm = gsap.matchMedia();
      mm.add(MQ.desktop, () => {
        gsap.utils.toArray<HTMLElement>("[data-speed]").forEach((el) => {
          gsap.to(el, {
            yPercent: -100 * Number(el.dataset.speed),
            ease: "none",
            scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
          });
        });

        const cards = gsap.utils.toArray<HTMLElement>("[data-stack]");
        cards.forEach((card, i) => {
          const next = cards[i + 1];
          if (!next) return;
          gsap.to(card, {
            scale: 0.9,
            ease: "none",
            scrollTrigger: { trigger: next, start: "top bottom", end: "top 15%", scrub: true },
          });
        });

        gsap.utils.toArray<HTMLElement>("[data-scale-in]").forEach((el) => {
          gsap.fromTo(
            el,
            { scale: 0.88, borderRadius: 72 },
            {
              scale: 1,
              borderRadius: 40,
              ease: "none",
              scrollTrigger: { trigger: el, start: "top bottom", end: "top 30%", scrub: true },
            },
          );
        });
      });

      ScrollTrigger.refresh();
    });

    return () => {
      cancelled = true;
      ctx?.revert();
      mm?.revert();
    };
  }, [pathname]);

  return null;
}
