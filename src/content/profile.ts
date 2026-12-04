export const profile = {
  name: "Paras Singh Sindhwal",
  shortName: "Paras",
  role: "Frontend engineer",
  currentTitle: "SDE-II",
  years: "6+ years",
  coreStack: "React, Next.js, TypeScript",
  headline: "Frontend engineer building fast, complex React & Next.js apps.",
  tagline:
    "I build design systems and rich interactive UIs, and keep them fast. Currently rebuilding a production event-ticketing SaaS on Next.js 16 and React 19, where I own event creation, the page editor and checkout.",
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
    "I'm a frontend engineer (SDE-II) with 6+ years of experience shipping SaaS products in JavaScript and TypeScript. Right now I'm rebuilding a production Vue.js app on Next.js 16 and React 19, where I own the event experience end to end and write the architecture decision records for it.",
    "I like the hard parts of the frontend: design systems that a whole product is built on, rich interactive UIs like canvas-based design tools and editable data grids, plus the unglamorous work of making pages fast. Core Web Vitals, SEO architecture and cache-busting releases are part of my day job.",
    "I'm comfortable across the stack when a feature needs it. I've built REST APIs with Node.js and Django and integrated third-party payments end-to-end.",
  ],
  strengths: [
    {
      title: "Next.js & React platforms",
      body: "Rebuilding a production SaaS on Next.js 16 + React 19: I own event creation, the page editor and checkout, a shared rendering package, and the ADRs behind them.",
    },
    {
      title: "Design systems & UI architecture",
      body: "Led an in-house Vue 3 + TypeScript component library (26 components, semantic SCSS tokens) and migrated the product's UI onto it. Also built a canvas-based design editor.",
    },
    {
      title: "Performance & SEO",
      body: "Improved Core Web Vitals and SEO architecture in production, and shipped site-wide cache busting so releases reach users immediately.",
    },
  ],
} as const;

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");
