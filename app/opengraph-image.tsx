import { ImageResponse } from "next/og";
import { site } from "@/lib/data";

/* Share preview for LinkedIn, WhatsApp, X etc. — black & white, 1200×630. */
export const alt = `${site.name} — ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
// Rendered once at build time (the site is a static export).
export const dynamic = "force-static";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#000",
          color: "#fff",
          padding: "64px 72px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <svg width="64" height="64" viewBox="0 0 32 32">
            <rect x="0.5" y="0.5" width="31" height="31" rx="8.5" fill="#fff" />
            <circle cx="15.5" cy="15.5" r="7.4" fill="none" stroke="#000" strokeWidth="3.2" />
            <path d="M18.6 18.6 L24 24" stroke="#000" strokeWidth="3.2" strokeLinecap="round" />
          </svg>
          <div style={{ fontSize: 34, fontWeight: 700, letterSpacing: -1 }}>{site.name}</div>
        </div>

        <div style={{ display: "flex", fontSize: 76, fontWeight: 700, lineHeight: 1.02, letterSpacing: -3, maxWidth: 1000 }}>
          We build digital products that move businesses forward.
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, color: "rgba(255,255,255,0.6)" }}>
          <div>Websites · Mobile apps · AI automation</div>
          <div>{site.location}</div>
        </div>
      </div>
    ),
    size,
  );
}
