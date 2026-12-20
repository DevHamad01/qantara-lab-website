"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

/**
 * Link to a home-page section. On the home page it is a plain "#id" anchor
 * (smooth-scrolled by Lenis); on other pages it navigates to "/#id".
 */
export default function HashLink({
  id,
  className,
  children,
  onClick,
  ...rest
}: { id: string; className?: string; children: React.ReactNode; onClick?: () => void } & React.AriaAttributes) {
  const pathname = usePathname();
  if (pathname === "/") {
    return (
      <a href={`#${id}`} className={className} onClick={onClick} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link href={`/#${id}`} className={className} onClick={onClick} {...rest}>
      {children}
    </Link>
  );
}
