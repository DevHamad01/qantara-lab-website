/* Third-party logos keep their ORIGINAL brand colours (the only colour on the site). */
import {
  siReact, siNextdotjs, siTypescript, siNodedotjs, siFlutter, siSwift, siKotlin, siPython,
  siFirebase, siSupabase, siPostgresql, siMongodb, siDocker, siKubernetes, siTailwindcss,
  siGooglecloud, siStripe, siShopify, siVercel, siWhatsapp,
} from "simple-icons";

type SI = { title: string; hex: string; path: string };

function SimpleIcon({ icon, className }: { icon: SI; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path d={icon.path} fill={`#${icon.hex}`} />
    </svg>
  );
}

export function WhatsAppIcon({ className }: { className?: string }) {
  return <SimpleIcon icon={siWhatsapp} className={className} />;
}

export function GoogleG({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden>
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
    </svg>
  );
}

export function FigmaMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 38 57" className={className} aria-hidden>
      <path fill="#1ABCFE" d="M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0z" />
      <path fill="#0ACF83" d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 1 1-19 0z" />
      <path fill="#FF7262" d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19z" />
      <path fill="#F24E1E" d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5z" />
      <path fill="#A259FF" d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5z" />
    </svg>
  );
}

const simple: SI[] = [
  siReact, siNextdotjs, siTypescript, siNodedotjs, siFlutter, siSwift, siKotlin, siPython,
  siFirebase, siSupabase, siPostgresql, siMongodb, siDocker, siKubernetes, siTailwindcss,
  siGooglecloud, siStripe, siShopify, siVercel,
];

export const brands: { name: string; Icon: (p: { className?: string }) => React.ReactElement }[] = [
  { name: "Google", Icon: GoogleG },
  { name: "Figma", Icon: FigmaMark },
  ...simple.map((icon) => ({
    name: icon.title,
    Icon: ({ className }: { className?: string }) => <SimpleIcon icon={icon} className={className} />,
  })),
];
