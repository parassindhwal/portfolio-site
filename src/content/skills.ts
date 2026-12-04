/** Shown first, emphasized. Keep this to your strongest 6–8. */
export const coreSkills = [
  "React",
  "Next.js",
  "TypeScript",
  "Vue 3",
  "Tailwind CSS",
  "HTML5 Canvas",
  "Core Web Vitals",
];

/** Everything else, grouped. Recruiters keyword-search, so keep it complete. */
export const skills: { group: string; items: string[] }[] = [
  {
    group: "Frontend",
    items: ["React", "Next.js", "Vue.js (2/3)", "Pinia", "Redux", "Tailwind CSS", "Fabric.js / Canvas", "Element Plus"],
  },
  {
    group: "Backend",
    items: ["Node.js", "Express.js", "MoleculerJS", "Django", "REST APIs", "JWT / OAuth", "Square APIs"],
  },
  { group: "Languages", items: ["TypeScript", "JavaScript (ES6+)", "HTML5", "CSS3", "Python", "Java"] },
  { group: "Databases", items: ["PostgreSQL", "MongoDB", "MySQL", "Firebase"] },
  { group: "Tools", items: ["Git", "Vite", "Rollup", "Postman", "DBeaver"] },
  {
    group: "Focus",
    items: ["Web performance (Core Web Vitals)", "SEO", "Frontend architecture", "Rich interactive UIs"],
  },
];
