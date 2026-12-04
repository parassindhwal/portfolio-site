/**
 * Projects shown on the site. Edit freely:
 * - `featured: true` puts a project in the grid on the home page (order = array order).
 * - `caseStudy` (optional) gives the project its own page at /projects/<slug>.
 *   `role` and `decisions` are optional; they're how seniority shows without metrics.
 * - Work projects are proprietary, so they have no links; describe them in your own words.
 * Search this file for TODO to find things worth filling in.
 */
export type Project = {
  slug: string;
  title: string;
  kind: "work" | "personal";
  year?: string;
  summary: string;
  stack: string[];
  links?: { live?: string; github?: string };
  featured: boolean;
  caseStudy?: {
    context: string;
    role?: string;
    built: string[];
    decisions?: string[];
    outcome: string[];
  };
};

export const projects: Project[] = [
  {
    slug: "ticket-generator-nextjs",
    title: "Ticket Generator on Next.js",
    kind: "work",
    year: "2026",
    summary:
      "Rebuilding a production event-ticketing SaaS from Vue.js onto a Next.js 16 + React 19 monorepo. I own event creation, the event-page editor, and the public event page with checkout.",
    stack: ["Next.js 16 (App Router)", "React 19", "TypeScript", "Tailwind CSS v4", "TanStack Query", "Zustand", "React Hook Form + Zod", "next-intl", "Vitest", "Turborepo"],
    featured: true,
    caseStudy: {
      context:
        "Ticket Generator's Vue.js app is being rebuilt as a Next.js 16 + React 19 monorepo (pnpm + Turborepo): a logged-in dashboard and a public app that serves published event pages, sharing a UI kit, a design system, types and an event-page package. The new app runs alongside the old one, with a compatible login, so customers can switch back while each area moves over. Across both apps the team has built about 90 pages so far.",
      role: "Since joining the rebuild in October 2026 I've been its most active contributor, owning the event experience end to end: event creation and management, the event-page editor, the public guest event page with its checkout, and the shared package that defines and renders event pages in both apps. I also wrote the architecture decision records (ADRs) for my area.",
      built: [
        "Event creation and management: time-zone-correct scheduling, currencies, ticket tiers including multi-entry tiers, drafts with revisions, duplicating an event onto new dates, read-only ended events, and Live / Upcoming / Ended / Drafts views.",
        "A fixed-layout event-page editor with a section rail, autosave, a publish flow with a pre-publish checklist, a live checkout panel and a test checkout in preview.",
        "The public, guest-facing event page and its checkout flow in the public Next.js app.",
        "A shared event-page package: one content model and renderer used by both the dashboard (editor preview) and the public app (live page).",
        "Moved event creation onto the new design system and extended the system with a multi-select dropdown.",
        "Vitest suites for events, the editor and the event-page package, plus QA hardening for keyboard focus and accessibility, dark mode, right-to-left layouts and form error states.",
      ],
      decisions: [
        "Wrote the ADR to replace a free-form block builder with a fixed-layout editor, trading unlimited flexibility for pages that are predictable to edit and render.",
        "Made one content model and renderer the single source of truth for both apps, so the editor preview always matches the published page.",
        "Made event creation idempotent, so a double click or a network retry can't create duplicate events.",
        "Wrote the ADR for a gateway registry, so new payment providers plug in without changing existing checkout code (open/closed principle).",
        "Wrote the ADRs for shipping section drag-and-drop behind a feature flag, and for a production-readiness QA pass before launch.",
      ],
      outcome: [
        "The event experience (creation, editing, publishing and the guest-facing page) is built on the new Next.js stack, with tests and ADRs that document how it works and why.",
        "Preview and live pages can't drift apart, because both apps render from the same package.",
      ],
    },
  },
  {
    slug: "design-system",
    title: "Design system & component library",
    kind: "work",
    year: "2024–26",
    summary:
      "An in-house Vue 3 + TypeScript component library with semantic SCSS design tokens, used across every major area of an event-ticketing SaaS.",
    stack: ["Vue 3", "TypeScript", "SCSS", "Element Plus", "Vite"],
    featured: true,
    caseStudy: {
      context:
        "Ticket Generator is a large event-ticketing product. Its colors lived in an ad-hoc stylesheet, and buttons, inputs and other controls were hand-rolled across dozens of screens.",
      role: "Led the design system and was its primary contributor, working with one other engineer. I built all three foundation files (color tokens, typography, shared styles) and 11 of its 26 components: Button, Input, Select, SelectView, RadioButton, Chip, Tabs, Table, Drawer, Popconfirm and the icon wrapper.",
      built: [
        "Semantic color tokens (primary, hover, disabled, error, success, caution, placeholder, borders, backgrounds) and a typography scale (headlines, subtitles, helper, error and link styles) in SCSS.",
        "Core form and navigation components on Vue 3 + TypeScript, built on top of Element Plus with a consistent visual layer.",
        "A Button variants API covering type, size, icon, round, plain, disabled and loading states, which became the most widely used component in the app.",
        "Custom keyboard focus styles (:focus-visible) on the core controls.",
      ],
      decisions: [
        "Wrapped Element Plus instead of rebuilding from scratch, keeping its keyboard handling and accessibility behavior while giving the team one consistent look and a smaller, product-specific API.",
        "Named tokens by meaning (primary, error, disabled) rather than by color, and replaced the old ad-hoc color file with a single, cleaner token file.",
        "Migrated the app onto each primitive right after building it, rather than letting old and new UI coexist: Button across 86 files the day after it shipped, then Input across 45.",
      ],
      outcome: [
        "Adopted across about 80 files and every major product area: event creation and management, ticket design, bulk generation, campaigns and email, onboarding and login, account settings and billing.",
        "The Button component alone is referenced in more than 160 files.",
      ],
    },
  },
  {
    slug: "core-web-vitals-and-seo",
    title: "Core Web Vitals & SEO",
    kind: "work",
    summary:
      "Improved Core Web Vitals and SEO architecture across the product's web pages, and added site-wide cache busting so releases reach users immediately.",
    stack: ["Web performance", "SEO", "Caching"],
    featured: true,
    caseStudy: {
      // TODO: describe which pages/sites and what was wrong (slow LCP? layout shift? poor indexing?).
      context:
        "Search traffic matters for the product's public pages, and slow page loads were hurting both rankings and users.",
      built: [
        "Improved Core Web Vitals on the product's web pages.",
        "Reworked the SEO architecture of the site.",
        "Implemented site-wide cache busting so every release reaches users immediately instead of being stuck behind stale caches.",
        // TODO: name the specific techniques (image optimization, code splitting, font loading, SSR, metadata…).
      ],
      outcome: ["Better search rankings and faster page loads."],
    },
  },
  {
    slug: "bulk-qr-engine-and-data-grid",
    title: "Data grid & bulk QR engine",
    kind: "work",
    summary:
      "A lightweight vanilla-JS editable data grid and a high-performance bulk QR generation engine that replaced heavy third-party dependencies.",
    stack: ["JavaScript", "DOM APIs"],
    featured: true,
    caseStudy: {
      // TODO: describe the problem in your own words (batch sizes, what was slow before).
      context:
        "Customers generate QR codes in bulk, and the existing flow leaned on heavy third-party dependencies.",
      built: [
        "Wrote a lightweight editable data grid in vanilla JS for reviewing and editing rows before generation.",
        "Built a high-performance bulk QR generation engine.",
        // TODO: add the key techniques you used to make generation fast.
      ],
      decisions: [
        "Chose a purpose-built vanilla-JS grid over a general-purpose library, cutting dependency weight and keeping full control of behavior.",
      ],
      outcome: ["Replaced heavy third-party dependencies with lean, purpose-built code."],
    },
  },
  {
    slug: "canvas-design-tool",
    title: "Canvas design tool",
    kind: "work",
    summary:
      "A browser-based design editor for tickets and QR assets, with dynamic text, image manipulation and a custom undo/redo system.",
    stack: ["Fabric.js", "HTML5 Canvas", "JavaScript"],
    featured: false,
    caseStudy: {
      // TODO: add a sentence on who uses it and why it was needed.
      context:
        "Event organizers needed to design their own tickets and QR-code assets without leaving the product or learning a separate design tool.",
      role: "Architected the editor: its structure, state model and core editing features.",
      built: [
        "Built the editor on Fabric.js (HTML5 Canvas), with dynamic text and image manipulation.",
        "Designed a custom undo/redo state system for the editor.",
        // TODO: add a technical detail you're proud of (performance, export pipeline, etc.).
      ],
      decisions: [
        "Built undo/redo as a dedicated, custom state system for the editor rather than an off-the-shelf add-on.",
        // TODO: say WHY (that's what shows seniority), and add another trade-off (why Fabric.js, how designs are saved/exported).
      ],
      outcome: ["Organizers can design branded tickets and QR assets without leaving the product."],
    },
  },
  {
    slug: "square-payments-integration",
    title: "Square payments integration",
    kind: "work",
    summary:
      "OAuth-based Square integration letting US event organizers connect their own accounts and receive ticket payments directly.",
    stack: ["Square APIs", "OAuth"],
    featured: false,
    caseStudy: {
      context:
        "US organizers wanted ticket revenue to land in their own Square accounts rather than being routed through the platform.",
      built: [
        "Implemented the Square OAuth flow so organizers can connect their own Square accounts.",
        "Routed ticket payments to the organizer's connected account.",
        // TODO: add details (webhooks, refunds, token handling) if relevant.
      ],
      outcome: ["Organizers in the US get paid directly for ticket sales through the app."],
    },
  },
  {
    slug: "simple-cloud-storage",
    title: "Simple Cloud Storage",
    kind: "personal",
    year: "2024",
    summary:
      "A secure file manager with JWT auth, granular Public/Private/Shared permissions, nested directories, metadata search and streamed uploads and downloads.",
    stack: ["Node.js", "Express.js", "MySQL", "JWT"],
    // TODO: add the GitHub link, e.g. { github: "https://github.com/parassindhwal/<repo>" }
    links: {},
    featured: true,
  },
  // Tutorial clones. Hidden because they weaken a senior-level profile; set featured: true to show.
  {
    slug: "disney-plus-clone",
    title: "Disney+ Clone",
    kind: "personal",
    summary:
      "A responsive streaming-catalog UI with Firebase authentication, real-time Firestore content, Redux state and dynamic routing.",
    stack: ["React", "Redux", "Firebase"],
    links: {
      live: "https://disney-plus-clone-107f1.firebaseapp.com/",
      github: "https://github.com/parassindhwal/Disney-Clone",
    },
    featured: false,
  },
  {
    slug: "twitter-clone",
    title: "Twitter Clone",
    kind: "personal",
    summary: "Social feed with comments and likes, server-side rendered for a smooth experience.",
    stack: ["Next.js", "Firebase", "Tailwind CSS", "Recoil"],
    links: {
      live: "https://twitter-next-clone-1.vercel.app/",
      github: "https://github.com/parassindhwal/Twitter-next-clone-1",
    },
    featured: false,
  },
  {
    slug: "netflix-clone",
    title: "Netflix Clone",
    kind: "personal",
    summary: "Streaming UI with Stripe-powered subscription checkout.",
    stack: ["React", "Firebase", "Stripe"],
    links: {
      live: "https://netflix-clone-1-49497.web.app/",
      github: "https://github.com/parassindhwal/netflix-clone-1",
    },
    featured: false,
  },
  {
    slug: "google-clone",
    title: "Google Search Clone",
    kind: "personal",
    summary: "Search UI backed by the Google Custom Search API.",
    stack: ["React", "Google API"],
    links: {
      live: "https://dhond-dhond.netlify.app/",
      github: "https://github.com/parassindhwal/google-clone",
    },
    featured: false,
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
/** Only featured projects get public case-study pages. */
export const caseStudies = featuredProjects.filter((p) => p.caseStudy);
export const getProject = (slug: string) => caseStudies.find((p) => p.slug === slug);
