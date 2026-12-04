/**
 * Projects shown on the site. Edit freely:
 * - `featured: true` puts a project in the grid on the home page.
 * - `caseStudy` (optional) gives the project its own page at /projects/<slug>.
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
    built: string[];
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
      built: [
        "Architected the editor on Fabric.js (HTML5 Canvas), with dynamic text and image manipulation.",
        "Designed a custom undo/redo state system for the editor.",
        // TODO: add a technical detail you're proud of (performance, export pipeline, etc.).
      ],
      // TODO: add numbers if you have them (designs created, time saved, etc.).
      outcome: ["Organizers can design branded tickets and QR assets without leaving the product."],
    },
  },
  {
    slug: "bulk-qr-engine-and-data-grid",
    title: "Bulk QR engine & data grid",
    kind: "work",
    summary:
      "A high-performance bulk QR generation engine and a lightweight vanilla-JS editable data grid that replaced heavy third-party dependencies.",
    stack: ["JavaScript"],
    featured: true,
    caseStudy: {
      // TODO: describe the problem in your own words (batch sizes, what was slow before).
      context:
        "Customers generate QR codes in bulk, and the existing flow leaned on heavy third-party dependencies.",
      // TODO: add the key techniques you used to make generation fast.
      built: [
        "Built a high-performance bulk QR generation engine.",
        "Wrote a lightweight editable data grid in vanilla JS for reviewing and editing rows before generation, replacing a heavy dependency.",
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
    featured: true,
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
    featured: true,
  },
  // Older projects from the previous portfolio. Set featured: true to show them.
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
export const caseStudies = projects.filter((p) => p.caseStudy);
export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
