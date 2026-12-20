/** Qantara Lab mark — a black "Q" on a white tile. Same mark as the favicon (app/icon.svg). */
export function QMark({ className = "size-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <rect x="0.5" y="0.5" width="31" height="31" rx="8.5" fill="#fff" stroke="rgb(0 0 0 / 0.12)" />
      <circle cx="15.5" cy="15.5" r="7.4" fill="none" stroke="#000" strokeWidth="3.2" />
      <path d="M18.6 18.6 L24 24" stroke="#000" strokeWidth="3.2" strokeLinecap="round" />
    </svg>
  );
}

export default function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <QMark />
      <span className="text-[17px] font-semibold tracking-[-0.04em]">
        Qantara<span className="font-normal opacity-60"> Lab</span>
      </span>
    </span>
  );
}
