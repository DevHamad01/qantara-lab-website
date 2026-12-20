import type { Visual } from "@/lib/data";

/*
  Monochrome placeholder mockups drawn in HTML. They use `currentColor`,
  so they work on black and on white. Swap for real screenshots later.
  `--mock-inv` must be set to the opposite of the text colour (for filled bubbles).
*/

const bar = "rounded-full bg-current";

function Browser({ children }: { children: React.ReactNode }) {
  return (
    <div className="w-full overflow-hidden rounded-t-2xl border border-b-0 border-current/20">
      <div className="flex items-center gap-1.5 border-b border-current/15 px-4 py-3">
        {[0, 1, 2].map((d) => (
          <span key={d} className="size-2.5 rounded-full bg-current opacity-25" />
        ))}
        <span className={`ml-4 h-2 w-40 ${bar} opacity-15`} />
      </div>
      {children}
    </div>
  );
}

function Web() {
  return (
    <div className="flex h-full items-end px-6 pt-10 md:px-12">
      <Browser>
        <div className="p-6 md:p-10">
          <div className={`h-3 w-24 ${bar} opacity-30`} />
          <div className={`mt-6 h-6 w-3/4 ${bar} opacity-70`} />
          <div className={`mt-3 h-6 w-1/2 ${bar} opacity-70`} />
          <div className="mt-8 grid grid-cols-3 gap-4">
            {[0, 1, 2].map((c) => (
              <div key={c} className="aspect-[3/4] rounded-xl bg-current opacity-10" />
            ))}
          </div>
        </div>
      </Browser>
    </div>
  );
}

function Dashboard() {
  return (
    <div className="flex h-full items-end px-6 pt-10 md:px-12">
      <Browser>
        <div className="grid grid-cols-4 gap-4 p-5">
          <div className="col-span-1 space-y-3">
            {[60, 80, 50, 70, 40].map((w, i) => (
              <div key={i} className={`h-2 ${bar} opacity-25`} style={{ width: `${w}%` }} />
            ))}
          </div>
          <div className="col-span-3 space-y-4">
            <div className="grid grid-cols-3 gap-3">
              {[0, 1, 2].map((c) => (
                <div key={c} className="h-16 rounded-xl bg-current opacity-10" />
              ))}
            </div>
            <div className="flex h-32 items-end gap-2 rounded-xl border border-current/15 p-4">
              {[40, 65, 50, 80, 60, 95, 70, 85, 55, 90].map((h, i) => (
                <div key={i} className="flex-1 rounded-t bg-current" style={{ height: `${h}%`, opacity: 0.15 + i * 0.07 }} />
              ))}
            </div>
          </div>
        </div>
      </Browser>
    </div>
  );
}

function Mobile() {
  return (
    <div className="flex h-full items-end justify-center gap-6 pt-10">
      {[0, 1].map((n) => (
        <div
          key={n}
          className={`w-[42%] max-w-[230px] rounded-t-[34px] border-[6px] border-b-0 border-current p-4 ${n ? "mb-[-8%] opacity-50" : ""}`}
        >
          <div className={`mx-auto h-1.5 w-16 ${bar} opacity-40`} />
          <div className="mt-6 aspect-square rounded-2xl bg-current opacity-15" />
          <div className={`mt-5 h-3 w-3/4 ${bar} opacity-60`} />
          <div className={`mt-3 h-2 w-1/2 ${bar} opacity-25`} />
          <div className="mt-6 grid grid-cols-2 gap-3">
            <div className="aspect-[4/3] rounded-xl bg-current opacity-10" />
            <div className="aspect-[4/3] rounded-xl bg-current opacity-10" />
          </div>
        </div>
      ))}
    </div>
  );
}

function Chat() {
  const rows: [string, "in" | "out"][] = [
    ["w-2/3", "in"],
    ["w-1/2", "out"],
    ["w-3/4", "in"],
    ["w-2/5", "out"],
  ];
  return (
    <div className="mx-auto flex h-full max-w-[460px] flex-col justify-center gap-4 p-6">
      {rows.map(([w, dir], i) => (
        <div
          key={i}
          className={`${w} rounded-3xl px-5 py-4 ${dir === "out" ? "self-end bg-current" : "self-start border border-current/20"}`}
        >
          {[100, 66].map((pct) => (
            <div
              key={pct}
              className={`h-2 rounded-full ${pct === 66 ? "mt-2" : ""} ${dir === "out" ? "" : "bg-current opacity-40"}`}
              style={{ width: `${pct}%`, ...(dir === "out" ? { background: "var(--mock-inv)", opacity: 0.7 } : {}) }}
            />
          ))}
        </div>
      ))}
    </div>
  );
}

function Design() {
  return (
    <div className="relative flex h-full items-center justify-center p-8">
      {/* canvas with frames, a selection box and a cursor */}
      <div className="relative grid w-full max-w-[420px] grid-cols-2 gap-4">
        <div className="col-span-2 h-24 rounded-2xl border border-current/20" />
        <div className="relative h-36 rounded-2xl bg-current/10">
          <span className="absolute -inset-1.5 rounded-[18px] border border-dashed border-current/70" />
          {[["-left-2.5", "-top-2.5"], ["-right-2.5", "-top-2.5"], ["-left-2.5", "-bottom-2.5"], ["-right-2.5", "-bottom-2.5"]].map(
            ([x, y]) => (
              <span key={x + y} className={`absolute ${x} ${y} size-2.5 border border-current bg-[var(--mock-inv)]`} />
            ),
          )}
        </div>
        <div className="space-y-3 rounded-2xl border border-current/20 p-4">
          <div className={`h-2.5 w-3/4 ${bar} opacity-60`} />
          <div className={`h-2 w-1/2 ${bar} opacity-25`} />
          <div className="flex gap-2 pt-3">
            {[1, 0.6, 0.3, 0.12].map((o) => (
              <span key={o} className="size-5 rounded-full bg-current" style={{ opacity: o }} />
            ))}
          </div>
        </div>
        <svg viewBox="0 0 24 24" className="absolute bottom-6 left-[46%] size-7 drop-shadow" aria-hidden>
          <path d="M4 3l7 17 2.5-7.5L21 10z" fill="currentColor" stroke="var(--mock-inv)" strokeWidth="1.2" />
        </svg>
      </div>
    </div>
  );
}

function Cloud() {
  const nodes = [
    { x: 50, y: 18 },
    { x: 18, y: 55 },
    { x: 50, y: 55 },
    { x: 82, y: 55 },
    { x: 34, y: 86 },
    { x: 66, y: 86 },
  ];
  const links = [[0, 1], [0, 2], [0, 3], [1, 4], [2, 4], [2, 5], [3, 5]];
  return (
    <div className="flex h-full items-center justify-center p-8">
      <svg viewBox="0 0 100 100" className="w-full max-w-[380px]" aria-hidden>
        {links.map(([a, b]) => (
          <line
            key={`${a}-${b}`}
            x1={nodes[a].x}
            y1={nodes[a].y}
            x2={nodes[b].x}
            y2={nodes[b].y}
            stroke="currentColor"
            strokeOpacity="0.3"
            strokeWidth="0.6"
            strokeDasharray="2 2"
          />
        ))}
        {nodes.map((n, i) => (
          <g key={i}>
            <rect x={n.x - 9} y={n.y - 6} width="18" height="12" rx="3" fill="var(--mock-inv)" stroke="currentColor" strokeOpacity={i === 0 ? 1 : 0.5} strokeWidth="0.8" />
            {[0, 1].map((r) => (
              <rect key={r} x={n.x - 6} y={n.y - 3 + r * 4} width={r ? 7 : 12} height="1.6" rx="0.8" fill="currentColor" fillOpacity={0.5} />
            ))}
          </g>
        ))}
      </svg>
    </div>
  );
}

export default function Mockup({ kind }: { kind: Visual }) {
  switch (kind) {
    case "mobile":
      return <Mobile />;
    case "chat":
      return <Chat />;
    case "dashboard":
      return <Dashboard />;
    case "design":
      return <Design />;
    case "cloud":
      return <Cloud />;
    default:
      return <Web />;
  }
}
