/* ──────────────────────────────────────────────────────────────
   DUMMY CONTENT — replace with Qantara Lab's real data later.
   Every section and page reads from this one file.
   ────────────────────────────────────────────────────────────── */

export const site = {
  name: "Qantara Lab",
  tagline: "Digital product studio",
  url: "https://qantaralab.com", // used for SEO / share previews — change to the real domain
  email: "hello@qantaralab.com",
  phone: "+92 300 0000000",
  whatsapp: "923000000000", // international format, digits only (used for wa.me link)
  location: "Islamabad, Pakistan",
  city: "Islamabad",
  founded: "2025",
  timezone: "Asia/Karachi",
  available: "Available for new projects",
};

/* Links start with "/" so they also work from case-study pages. */
export const nav = [
  { label: "Services", href: "/#services", id: "services" },
  { label: "Work", href: "/#work", id: "work" },
  { label: "Process", href: "/#process", id: "process" },
  { label: "About", href: "/#about", id: "about" },
  { label: "FAQ", href: "/#faq", id: "faq" },
];

export const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com/" },
  { label: "Instagram", href: "https://www.instagram.com/" },
  { label: "GitHub", href: "https://github.com/" },
  { label: "Behance", href: "https://www.behance.net/" },
];

export const hero = {
  // The word wrapped in *asterisks* is set in the serif italic accent.
  title: "We build digital products that *move* businesses forward.",
  lead:
    "Qantara Lab designs and engineers websites, apps and AI automation for founders and teams who care about the details.",
};

export const manifesto =
  "Qantara means bridge. We sit between an idea and the people who will use it, turning strategy, design and engineering into one clean line from the first sketch to launch day and everything after.";

export const services = [
  {
    no: "01",
    title: "Web Development",
    desc: "Fast, accessible marketing sites and web apps built on modern stacks, made to be easy to grow.",
    tags: ["Next.js", "React", "Headless CMS", "E-commerce"],
    visual: "web",
  },
  {
    no: "02",
    title: "Mobile Apps",
    desc: "Native-feeling iOS and Android apps from a single codebase, from first prototype to app-store release.",
    tags: ["Flutter", "React Native", "Swift", "Kotlin"],
    visual: "mobile",
  },
  {
    no: "03",
    title: "AI Automation",
    desc: "Smart workflows, chat assistants and AI auto-replies that take repetitive work off your team's plate.",
    tags: ["Workflows", "Chat assistants", "Integrations", "Data"],
    visual: "chat",
  },
  {
    no: "04",
    title: "UI / UX Design",
    desc: "Research-led product design, design systems and interfaces with real attention to type, spacing and motion.",
    tags: ["Product design", "Design systems", "Prototyping", "Branding"],
    visual: "design",
  },
  {
    no: "05",
    title: "Cloud & DevOps",
    desc: "Reliable infrastructure, CI/CD and monitoring so your product stays quick and online as it scales.",
    tags: ["Google Cloud", "Docker", "Kubernetes", "CI/CD"],
    visual: "cloud",
  },
] as const;

export type Visual = "web" | "mobile" | "dashboard" | "chat" | "design" | "cloud";

export type Project = {
  slug: string;
  title: string;
  client: string;
  category: string;
  year: string;
  summary: string;
  tags: string[];
  visual: Visual;
  services: string[];
  duration: string;
  challenge: string;
  solution: string;
  highlights: string[];
  results: { value: string; label: string }[];
};

export const work: Project[] = [
  {
    slug: "halcyon-commerce",
    title: "Halcyon Commerce",
    client: "Halcyon",
    category: "E-commerce website",
    year: "2026",
    summary: "A headless storefront that cut page load times in half and lifted conversion by 32%.",
    tags: ["Next.js", "Shopify", "Stripe"],
    visual: "web",
    services: ["UI / UX Design", "Web Development"],
    duration: "10 weeks",
    challenge:
      "Halcyon's old theme-based store was slow on mobile, hard for the team to update and losing customers at checkout.",
    solution:
      "We designed a new storefront from scratch and rebuilt it as a headless Next.js site on top of Shopify, with a faster checkout and a CMS the team can run on their own.",
    highlights: [
      "Mobile-first product pages with instant search",
      "One-page checkout with Stripe and local payment options",
      "Content editing without a developer",
    ],
    results: [
      { value: "2×", label: "Faster page loads" },
      { value: "+32%", label: "Conversion rate" },
      { value: "−40%", label: "Checkout drop-off" },
    ],
  },
  {
    slug: "meridian-health",
    title: "Meridian Health",
    client: "Meridian",
    category: "Mobile app",
    year: "2026",
    summary: "A patient app for bookings, reminders and records, live on iOS and Android.",
    tags: ["Flutter", "Firebase"],
    visual: "mobile",
    services: ["UI / UX Design", "Mobile Apps"],
    duration: "14 weeks",
    challenge:
      "Patients booked appointments by phone, missed visits were common and records lived in paper files.",
    solution:
      "A single Flutter app for iOS and Android with online booking, smart reminders and secure access to visit history and prescriptions.",
    highlights: ["Book in three taps", "Automatic reminders before every visit", "Secure records and prescriptions"],
    results: [
      { value: "25k+", label: "Downloads" },
      { value: "−45%", label: "Missed appointments" },
      { value: "4.8", label: "App store rating" },
    ],
  },
  {
    slug: "atlas-freight",
    title: "Atlas Freight",
    client: "Atlas Freight",
    category: "SaaS dashboard",
    year: "2025",
    summary: "Real-time fleet tracking and load planning for a growing logistics company.",
    tags: ["React", "Node.js", "PostgreSQL"],
    visual: "dashboard",
    services: ["UI / UX Design", "Web Development", "Cloud & DevOps"],
    duration: "16 weeks",
    challenge:
      "Dispatchers tracked 200+ trucks across spreadsheets and phone calls, with no live view of where loads were.",
    solution:
      "A real-time dashboard with live GPS tracking, drag-and-drop load planning and automatic status updates for customers.",
    highlights: ["Live map of the whole fleet", "Drag-and-drop load planning", "Automatic customer updates"],
    results: [
      { value: "200+", label: "Trucks tracked live" },
      { value: "−30%", label: "Empty kilometres" },
      { value: "3h", label: "Saved per dispatcher daily" },
    ],
  },
  {
    slug: "lumen-support",
    title: "Lumen Support",
    client: "Lumen",
    category: "AI automation",
    year: "2025",
    summary: "AI auto-replies across chat and email that now resolve 60% of tickets without a human.",
    tags: ["Python", "Workflows", "Integrations"],
    visual: "chat",
    services: ["AI Automation", "Cloud & DevOps"],
    duration: "8 weeks",
    challenge: "A small support team was buried under repeat questions, and replies took more than a day.",
    solution:
      "AI auto-replies trained on Lumen's help centre, connected to chat and email, with a clean hand-off to a human when needed.",
    highlights: ["Answers in seconds, day and night", "Smooth hand-off to the team", "Weekly insight reports"],
    results: [
      { value: "60%", label: "Tickets resolved automatically" },
      { value: "<1 min", label: "First reply time" },
      { value: "+18", label: "Customer satisfaction (pts)" },
    ],
  },
];

export const process = [
  { no: "01", title: "Discover", desc: "Workshops, research and a clear scope so everyone agrees on what success looks like." },
  { no: "02", title: "Design", desc: "Wireframes, then high-fidelity UI and prototypes you can click through before code." },
  { no: "03", title: "Build", desc: "Weekly releases to a staging link, so progress is visible and feedback lands early." },
  { no: "04", title: "Launch & grow", desc: "Go-live, analytics and ongoing support as the product and team grow." },
];

/* "Who we are" — story and values. */
export const about = {
  title: "We sweat the *details.*",
  story:
    "We started Qantara Lab in Islamabad with a simple belief: great software comes from people who talk to clients directly. No hand-offs, no layers, just the people building your product.",
  values: [
    { title: "Direct", desc: "You talk to the people who design and build your product." },
    { title: "Honest", desc: "Clear scope, clear timelines and no surprises along the way." },
    { title: "Crafted", desc: "Type, spacing, speed and code quality all get the same care." },
  ],
};

export const stats = [
  { value: 40, suffix: "+", label: "Projects shipped", note: "Websites, apps and automations live today." },
  { value: 12, suffix: "", label: "Countries served", note: "Clients across Pakistan, the Gulf, Europe and North America." },
  { value: 98, suffix: "%", label: "Clients who return", note: "Most clients come back for their next product." },
];

export const testimonials = [
  {
    quote:
      "Qantara Lab felt like part of our team. They shipped our new platform ahead of schedule and the quality is obvious in every detail.",
    name: "Sarah Khan",
    role: "Founder, Halcyon",
    photo: "",
  },
  {
    quote:
      "Clear communication, weekly demos and a design sense we haven't found anywhere else. We'll keep building with them.",
    name: "Daniel Reyes",
    role: "CTO, Atlas Freight",
    photo: "",
  },
];

/* No prices on the site: scope and cost are agreed on a call. */
export const faq = [
  {
    q: "How much does a project cost?",
    a: "Every product is different, so we don't publish fixed prices. After a short call about your goals, we send a clear proposal with scope, timeline and cost, with no obligation.",
  },
  {
    q: "How long does a typical project take?",
    a: "A marketing website usually takes 3 to 6 weeks. Apps and platforms usually take 8 to 16 weeks. You get a timeline with milestones before we start.",
  },
  {
    q: "Do you work with clients outside Pakistan?",
    a: "Yes. We work with teams across the Gulf, Europe and North America, and we overlap working hours so calls and feedback stay easy.",
  },
  {
    q: "Will I own the code and designs?",
    a: "Yes. Once the project is complete, all code, designs and accounts are fully yours. We're happy to sign an NDA before we start.",
  },
  {
    q: "What happens after launch?",
    a: "We stay on for support, fixes and new features through a monthly plan, or hand everything over to your team with documentation.",
  },
  {
    q: "How do we get started?",
    a: "Send us a message through the form or WhatsApp. We reply within one working day to set up a short call.",
  },
];

export const contact = {
  services: ["Website", "Mobile app", "AI automation", "UI / UX design", "Cloud & DevOps", "Something else"],
  timelines: ["As soon as possible", "Within 1–3 months", "Just exploring"],
};
