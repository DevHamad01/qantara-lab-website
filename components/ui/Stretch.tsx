"use client";

import { useLayoutEffect, useRef } from "react";

/**
 * Sizes a single line of text so it fills its container's full width exactly.
 * `crop` (0–1) shows only the top part of the letters, e.g. 0.6 = 60% visible.
 */
export default function Stretch({
  children,
  className = "",
  chars = false,
  crop,
}: {
  children: string;
  className?: string;
  chars?: boolean;
  crop?: number;
}) {
  const box = useRef<HTMLDivElement>(null);
  const text = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const fit = () => {
      if (!box.current || !text.current) return;
      text.current.style.fontSize = "100px";
      const w = text.current.getBoundingClientRect().width;
      if (w) text.current.style.fontSize = `${(100 * box.current.clientWidth) / w}px`;
      if (crop) box.current.style.height = `${text.current.offsetHeight * crop}px`;
    };
    fit();
    document.fonts?.ready.then(fit);
    window.addEventListener("stretch:fit", fit);
    const ro = new ResizeObserver(fit);
    if (box.current) ro.observe(box.current);
    return () => {
      ro.disconnect();
      window.removeEventListener("stretch:fit", fit);
    };
  }, [crop]);

  return (
    <div ref={box} className={`w-full overflow-hidden ${className}`}>
      <span
        ref={text}
        {...(chars ? { "data-chars": "" } : {})}
        className="block w-max whitespace-nowrap font-semibold leading-[0.8] tracking-[-0.06em]"
      >
        {children}
      </span>
    </div>
  );
}
