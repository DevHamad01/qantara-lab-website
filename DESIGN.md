# Qantara Lab — Design Theme ("Mono")

Portfolio and agency site for Qantara Lab. Strictly black and white in the Apple style, to match the LinkedIn brand.

## 1. What we learned from earlier projects

| Project | Product | Stack | Take from it |
|---|---|---|---|
| PR-1 Nuva | Vitamin landing page | Vite, GSAP, Lenis | clip-path expand, sticky card stack, two-row marquee, grain, nav that changes tone over dark sections |
| PR-2 CoreShift | HR SaaS | Next, Motion, Lenis | BlurText reveal, tight-tracked display headings, hairline borders, sticky stage choreography |
| PR-3 Studify | Courses | Next, Lenis | simple Reveal, edge-masked marquee, floating pill nav with active-section tracking |
| PR-4 FORME | Fashion, editorial | Vite, GSAP, Flip, Lenis | **Stretch giant words**, scroll-fill headline (grey → black), PillButton with rotating arrow, black inset card that scales in, expanding list |
| PR-5 Pointa | Logistics SaaS | Next, GSAP SplitText, Lenis | SplitHeading line masks, button text roll on hover, pinned scrub, HTML mockups |
| PR-7 BlabVerse | Social SaaS | Angular, GSAP, Lenis | data-attribute motion service, grain overlay, masked grid background, giant masked footer wordmark, bento grid, `.frame` word highlight |

What did not work for this brand: warm or multi-accent palettes, pastel cartoon imagery, gradients, gimmicky orbit and emoji UI, absolute rem layout (PR-4), and body text smaller than 13px.

## 2. Colour (black and white only)

| Token | Value | Use |
|---|---|---|
| `--black` | `#000000` | dark sections, primary buttons |
| `--ink` | `#0a0a0a` | text on white |
| `--ink-2` | `#1d1d1f` | dark cards on black |
| `--muted` | `#6e6e73` | secondary text on white |
| `--muted-d` | `#a1a1a6` | secondary text on black |
| `--line` | `#e5e5e7` / `rgba(255,255,255,.12)` | hairlines |
| `--surface` | `#f5f5f7` | soft cards on white |
| `--white` | `#ffffff` | light sections |

Location: Islamabad, Pakistan. Any clock shows Pakistan time (PKT). Prices are never shown.

Rules:
- No brand accent colour and no gradients (`linear-gradient` is allowed only as a transparent edge mask).
- Colour appears **only** in real third-party logos (Google, AWS, Figma, React and so on), which keep their original brand colours, and in screenshots of client work.
- Sections alternate black and white like Apple product pages, and the nav switches tone with `data-theme="dark"`.
- Text selection is inverted.

## 3. Typography

- **Display and UI:** Geist (variable), headings at weight 600, tracking -0.045em, line-height 0.95.
- **Labels:** Geist Mono, 11–12px, uppercase, tracking 0.08em, for eyebrows such as `[01] — Services`.
- **Accent:** Instrument Serif *italic*, at most one word per heading, in the same colour as the heading.
- Scale: hero `clamp(56px, 9vw, 160px)`, H2 `clamp(36px, 5vw, 80px)`, body 16–18px, and the giant wordmark stretched to the full width (Stretch).

## 4. Shape and surface

- Container: max 1440px, padding `clamp(20px, 4vw, 64px)`. Section padding: `clamp(96px, 12vw, 176px)`.
- Radius: 28px on cards, 40px on large panels, full pills on buttons.
- Edges: 1px hairlines, no coloured shadows (at most a faint neutral one). There is a light film-grain overlay over the whole page.

## 5. Motion

GSAP (ScrollTrigger and SplitText) plus Lenis, with a single motion layer driven by data attributes:
- `data-reveal` for blur and rise, `data-split` for line masks, `data-fill` for scroll-filled text, `data-speed` for parallax.
- Buttons: pill, text roll on hover, ↗ arrow rotates 45°.
- Easing: `cubic-bezier(0.16, 1, 0.3, 1)`.
- Heavy pinned scenes run on desktop only, and all motion respects `prefers-reduced-motion`.

## 6. Page structure

**Home**
1. **Nav**: glass pill. It switches tone over dark and light sections, highlights the active section, and opens a full-screen menu on mobile with a focus trap.
2. **Hero** (black): heading, an "Available for new projects" status with live PKT time, and the full "QANTARA" wordmark at the bottom of the first screen.
3. **Stack** (white): two compact rows of tech icons drifting in opposite directions, shown in their original colours.
4. **Manifesto** (white): scroll-fill paragraph.
5. **Services** (black): accordion beside a sticky mockup panel for each service.
6. **Selected work** (white): sticky card stack that links to the case studies.
7. **Process** (black): four steps with a progress line.
8. **Who we are** (white): story and three values.
9. **Proof** (white): stats with notes, plus testimonials.
10. **FAQ** (black): accordion. No prices; cost is agreed on a call.
11. **Contact** (white panel on black): WhatsApp, email and a form (services and timeline chips).
12. **Footer** (black): links, live PKT time, back to top, and the giant wordmark.

**Other pages**
- `/work`: grid of all projects.
- `/work/[slug]`: case study (meta, challenge and solution, highlights, results, gallery, next project).
- 404 page.

There is also a floating WhatsApp button, shown after the first screen.

## 7. Stack

Next.js 16 (App Router), React 19, TypeScript, Tailwind v4 (`@theme` tokens), GSAP and Lenis, `next/font` (Geist, Geist Mono, Instrument Serif), lucide-react for UI icons, and simple-icons (or official SVGs) for brand logos in their original colours.
