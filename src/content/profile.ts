export const profile = {
  name: "Paras Singh Sindhwal",
  shortName: "Paras",
  role: "Frontend engineer",
  currentTitle: "SDE-II",
  years: "6+ years",
  coreStack: "React, Next.js, TypeScript",
  headline: "Frontend engineer building fast, complex React & Next.js apps.",
  tagline:
    "I build rich interactive UIs (canvas editors, data grids) and keep them fast. Currently building pages and components for a production Vue → Next.js migration.",
  location: "Noida, India",
  // Set to undefined to hide the "open to work" badge.
  availability: "Open to Senior Frontend roles · Remote / India" as string | undefined,
  // Put your photo at public/images/paras.jpg (square, ≥ 400×400) and set this to "/images/paras.jpg".
  photo: "/images/paras.jpg" as string | undefined,
  email: "parassindhwal004@gmail.com",
  socials: {
    github: "https://github.com/parassindhwal",
    linkedin: "https://www.linkedin.com/in/paras-sindhwal-b3736712a/",
  },
  about: [
    "I'm a frontend engineer (SDE-II) with 6+ years of experience shipping SaaS products in JavaScript and TypeScript. Right now I'm helping migrate a production Vue.js app to Next.js, building the pages and reusable components of the new codebase.",
    "I like the hard parts of the frontend: rich interactive UIs like canvas-based design tools and editable data grids, plus the unglamorous work of making pages fast. Core Web Vitals, SEO architecture and cache-busting releases are part of my day job.",
    "I'm comfortable across the stack when a feature needs it. I've built REST APIs with Node.js and Django and integrated third-party payments end-to-end.",
  ],
  strengths: [
    {
      title: "Complex interactive UIs",
      body: "Architected a canvas-based design editor (Fabric.js) with a custom undo/redo system, and built an editable data grid from scratch.",
    },
    {
      title: "Performance & SEO",
      body: "Improved Core Web Vitals and SEO architecture in production, and shipped site-wide cache busting so releases reach users immediately.",
    },
    {
      title: "Architecture & migrations",
      body: "Migrating a production Vue app to Next.js + TypeScript, refactored a legacy SSR app to Vue 3 + Pinia, and owned two products end-to-end.",
    },
  ],
} as const;

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");
