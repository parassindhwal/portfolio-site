export const profile = {
  name: "Paras Singh Sindhwal",
  shortName: "Paras",
  role: "Full-stack engineer",
  headline: "Frontend-focused full-stack engineer building SaaS products.",
  tagline:
    "SDE-II with 6+ years shipping production web apps in React, Next.js and TypeScript, from canvas editors and data grids to payments and APIs.",
  location: "India",
  email: "parassindhwal004@gmail.com",
  socials: {
    github: "https://github.com/parassindhwal",
    linkedin: "https://www.linkedin.com/in/paras-sindhwal-b3736712a/",
  },
  // Drop a PDF at public/resume.pdf and set this to "/resume.pdf" to show the
  // Resume button. Use a version WITHOUT your phone number. The site is public.
  resumeUrl: undefined as string | undefined,
  about: [
    "I'm a frontend-focused full-stack engineer (SDE-II) with 6+ years of experience shipping SaaS products in JavaScript and TypeScript. Right now I'm helping migrate a production Vue.js app to Next.js.",
    "I like the hard parts of the frontend: rich interactive UIs like canvas-based design tools and editable data grids, plus the unglamorous work of making pages fast. Core Web Vitals, SEO architecture and cache-busting releases are part of my day job.",
    "On the backend I build REST APIs with Node.js and Django on PostgreSQL, and I've integrated third-party payments end-to-end.",
  ],
} as const;

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");
