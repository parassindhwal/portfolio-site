/** Shown first, emphasized. Keep this to your strongest 6–8. */
export const coreSkills = [
  "React 19",
  "Next.js (App Router)",
  "TypeScript",
  "Tailwind CSS",
  "TanStack Query",
  "Design systems",
  "Vue 3",
  "Core Web Vitals",
];

/** Everything else, grouped. Recruiters keyword-search, so keep it complete. */
export const skills: { group: string; items: string[] }[] = [
  {
    group: "Frontend",
    items: ["React", "Next.js", "TanStack Query", "Zustand", "React Hook Form + Zod", "next-intl (i18n)", "shadcn/ui", "Vue.js (2/3)", "Pinia", "Redux", "Tailwind CSS", "SCSS / design tokens", "Fabric.js / Canvas", "Element Plus"],
  },
  {
    group: "Backend",
    items: ["Node.js", "Express.js", "MoleculerJS", "Django", "REST APIs", "JWT / OAuth", "Square APIs"],
  },
  { group: "Languages", items: ["TypeScript", "JavaScript (ES6+)", "HTML5", "CSS3", "Python", "Java"] },
  { group: "Databases", items: ["PostgreSQL", "MongoDB", "MySQL", "Firebase"] },
  { group: "Tools", items: ["Git", "Turborepo", "pnpm", "Vitest", "Sentry", "Vite", "Rollup", "Postman", "DBeaver"] },
  {
    group: "Focus",
    items: ["Web performance (Core Web Vitals)", "SEO", "Frontend architecture", "Rich interactive UIs"],
  },
];
