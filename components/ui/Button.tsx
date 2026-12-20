import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

type Props = {
  href: string;
  children: string;
  variant?: "light" | "dark" | "outline-light" | "outline-dark";
  className?: string;
  external?: boolean;
};

const styles = {
  light: "bg-white text-black",
  dark: "bg-black text-white",
  "outline-light": "border border-white/25 text-white hover:border-white",
  "outline-dark": "border border-black/15 text-black hover:border-black",
};

/** Pill button: label rolls up on hover and the arrow turns 45°. Internal links use Next <Link>. */
export default function Button({ href, children, variant = "dark", className = "", external }: Props) {
  const cls = `btn group inline-flex h-13 items-center gap-3 rounded-full pl-6 pr-2 text-[15px] font-medium tracking-[-0.01em] transition-colors duration-500 ${styles[variant]} ${className}`;
  const inner = (
    <>
      <span className="btn-roll">
        <span>{children}</span>
        <span aria-hidden>{children}</span>
      </span>
      <span
        className={`grid size-9 place-items-center rounded-full ${
          variant === "light" || variant === "outline-dark" ? "bg-black text-white" : "bg-white text-black"
        }`}
      >
        <ArrowUpRight className="btn-arrow size-4" strokeWidth={2} />
      </span>
    </>
  );

  if (href.startsWith("/")) {
    return (
      <Link href={href} className={cls}>
        {inner}
      </Link>
    );
  }
  return (
    <a href={href} className={cls} {...(external ? { target: "_blank", rel: "noreferrer" } : {})}>
      {inner}
    </a>
  );
}
