export type Experience = {
  company: string;
  role: string;
  product?: string;
  location: string;
  start: string;
  end: string; // "Present" for the current role
  /** Use **double asterisks** to bold the key phrase of a bullet. */
  highlights: string[];
  /** How many highlights show before "Show more". Omit to show all. */
  highlightCount?: number;
  stack: string[];
};

export const experience: Experience[] = [
  {
    company: "Trycon Technologies",
    role: "SDE-II",
    product: "Ticket Generator (event & ticketing SaaS), QR products",
    location: "Noida, India",
    start: "Mar 2022",
    end: "Present",
    highlightCount: 5,
    highlights: [
      "**Rebuilding Ticket Generator from Vue.js on Next.js 16 + React 19** (App Router, TypeScript, Tailwind, TanStack Query); own event creation, the event-page editor and the public event page with checkout, and wrote the architecture decision records for them.",
      "**Led the in-house design system** (Vue 3, TypeScript, SCSS tokens over Element Plus) as primary contributor, building its foundations and 11 of 26 components, and migrated the app's UI onto it.",
      "**Architected a browser-based design tool** on Fabric.js (HTML5 Canvas) with dynamic text, image manipulation and a custom undo/redo state system.",
      "**Improved Core Web Vitals and SEO architecture**, raising search rankings and cutting page load times; implemented site-wide cache busting so releases reach users immediately.",
      "**Built a lightweight vanilla-JS editable data grid** and a high-performance bulk QR generation engine, replacing heavy third-party dependencies.",
      "**Built event and guest management features end-to-end** (event creation, guest lists, ticketing flows) across frontend and backend.",
      "**Refactored an SSR app to Vue 3 + Pinia** from legacy template engines with no build step; owned two feature-freeze products end-to-end for uptime and security.",
      "**Integrated Square payments via OAuth** so US organizers can connect their own Square accounts and receive ticket payments directly.",
      "**Building REST APIs on Django + PostgreSQL** as part of the backend migration, alongside existing Node.js services.",
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "TanStack Query", "Vue 3", "Pinia", "Element Plus", "SCSS", "Fabric.js", "Node.js", "Django", "PostgreSQL"],
  },
  {
    company: "Cognizant",
    role: "Program Analyst",
    location: "Chennai, India",
    start: "Jul 2020",
    end: "Mar 2022",
    highlights: [
      "**Ran day-to-day operations of the enterprise LMS** used for global internal training, managing roles and permissions for 10,000+ users.",
      "**Automated reporting workflows** and curriculum integrations, speeding up delivery of training content to project stakeholders.",
    ],
    stack: ["LMS administration", "Reporting automation"],
  },
];

export const education = {
  school: "Graphic Era Hill University",
  degree: "B.Tech, Computer Science and Engineering",
  location: "Dehradun, India",
  years: "2016 – 2020",
};
