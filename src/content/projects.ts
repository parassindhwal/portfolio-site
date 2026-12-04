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
    slug: "canvas-design-tool",
    title: "Canvas design tool",
    kind: "work",
    summary:
      "A browser-based design editor for tickets and QR assets, with dynamic text, image manipulation and a custom undo/redo system.",
    stack: ["Fabric.js", "HTML5 Canvas", "JavaScript"],
    featured: true,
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
    slug: "vue-to-nextjs-migration",
    title: "Vue → Next.js migration",
    kind: "work",
    summary:
      "Migrating the production Ticket Generator web app from Vue.js to Next.js (React, TypeScript): pages and reusable components for the new codebase.",
    stack: ["Next.js", "React", "TypeScript", "Vue.js"],
    featured: true,
    caseStudy: {
      // TODO: add why the team chose to migrate (SEO, ecosystem, hiring, performance…).
      context:
        "Ticket Generator is a production event and ticketing SaaS built on Vue.js. The team is moving it to Next.js with React and TypeScript.",
      // TODO: describe your exact scope (which areas or pages you own).
      role: "Contributor to the migration, building pages and reusable components in the new codebase.",
      built: [
        "Built pages of the new Next.js app in React and TypeScript.",
        "Built reusable components shared across the new codebase.",
        // TODO: add specifics (data fetching approach, component library, routing, testing).
      ],
      // TODO: add decisions such as how you ran old and new apps side by side, or how you typed APIs.
      outcome: ["The product is moving onto a typed React + Next.js codebase, built from reusable components."],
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
