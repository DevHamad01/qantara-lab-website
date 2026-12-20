/** Mono label like "[01] — Services". */
export default function Eyebrow({ no, children, className = "" }: { no?: string; children: string; className?: string }) {
  return (
    <p data-reveal className={`eyebrow flex items-center gap-3 opacity-60 ${className}`}>
      {no && <span>[{no}]</span>}
      {no && <span className="h-px w-8 bg-current" />}
      <span>{children}</span>
    </p>
  );
}
