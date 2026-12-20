# Qantara Lab: Agency & Portfolio Website

A strictly black-and-white agency and portfolio site in the Apple style, with case-study pages, a working contact form and full SEO setup.

Built with **Next.js 16 (App Router), React 19, Tailwind CSS v4, GSAP and Lenis**.

## Features

- A monochrome design system: black and white only, and third-party logos keep their original colours (see [DESIGN.md](DESIGN.md))
- A full-width stretched wordmark, line-mask heading reveals, scroll-filled text, parallax and counters
- One motion layer driven by data attributes: `data-split`, `data-chars`, `data-reveal`, `data-fill`, `data-counter`, `data-speed`, `data-stack` and `data-scale-in`
- A portfolio index at `/work` and a case-study page for every project at `/work/[slug]`
- A contact form that sends email through [Resend](https://resend.com), with a honeypot spam field
- SEO: metadata, generated Open Graph and Twitter images, sitemap, robots and JSON-LD
- A WhatsApp button, a back-to-top button, a live local clock and a custom 404 page
- A nav that switches tone over dark sections
- Respects `prefers-reduced-motion`

## Pages

| Route | What |
|---|---|
| `/` | Home: Hero, Tech Stack, Manifesto, Services, Work, Process, About, Proof, FAQ, Contact |
| `/work` | All projects |
| `/work/[slug]` | Case study for one project |
| 404 | Custom "wrong turn" page |
| `/sitemap.xml`, `/robots.txt` | SEO |
| `/opengraph-image` | Share preview for LinkedIn, WhatsApp and X |

## Tech stack

| | |
|---|---|
| Framework | Next.js 16 (App Router) + TypeScript |
| Styling | Tailwind CSS v4 |
| Animation | GSAP 3 (ScrollTrigger, SplitText) |
| Smooth scroll | Lenis |
| Icons | lucide-react, simple-icons |
| Fonts | Geist, Geist Mono, Instrument Serif |
| Email | Resend (optional) |

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the build
```

## Customize

Everything is in [lib/data.ts](lib/data.ts): company details, services, projects and case studies, about text, stats, testimonials and FAQ. Change a value there and every page updates.

- **Domain:** `site.url` is used for share previews and the sitemap. Set it to your real domain before going live.
- **WhatsApp:** `site.whatsapp` holds the number in international format, digits only (e.g. `923001234567`).
- **Testimonial photos:** put the files in `public/` and set `photo: "/name.jpg"`. They are shown in black and white automatically.
- **Project screenshots:** these are monochrome placeholder mockups for now, drawn in [components/ui/Mockup.tsx](components/ui/Mockup.tsx).

## Contact form email

The form posts to `/api/contact`, which sends the enquiry by email through Resend. Copy `.env.example` to `.env.local` and fill it in:

```
RESEND_API_KEY=...
CONTACT_TO_EMAIL=hello@qantaralab.com
CONTACT_FROM_EMAIL="Qantara Lab <website@qantaralab.com>"   # must be a domain verified in Resend
```

- **Development without a key:** enquiries are printed in the terminal.
- **Production without a key:** the form shows an error and asks the visitor to email or WhatsApp instead, so no enquiry is silently lost.

## Project structure

```
app/                   layout, pages, API route, SEO files
components/sections/   page sections
components/ui/         Button, Eyebrow, RichTitle, Stretch, BrandIcon, Mockup, ProjectCard, ...
components/Motion.tsx  the single animation layer
lib/data.ts            all content
DESIGN.md              design rules (colour, type, shape, motion)
```
