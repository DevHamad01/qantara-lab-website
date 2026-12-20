"use client";

import { useEffect, useState } from "react";
import { site } from "@/lib/data";

const fmt = new Intl.DateTimeFormat("en-GB", {
  timeZone: site.timezone,
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: false,
});

/** Live Pakistan time (PKT). Renders a placeholder on the server to avoid hydration mismatch. */
export default function LiveClock({ seconds = false, className = "" }: { seconds?: boolean; className?: string }) {
  const [now, setNow] = useState<string | null>(null);

  useEffect(() => {
    const tick = () => {
      const t = fmt.format(new Date());
      setNow(seconds ? t : t.slice(0, 5));
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [seconds]);

  return (
    <time suppressHydrationWarning className={`tabular-nums ${className}`}>
      {now ?? (seconds ? "--:--:--" : "--:--")} PKT
    </time>
  );
}
