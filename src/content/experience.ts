export type Experience = {
  company: string;
  role: string;
  product?: string;
  location: string;
  start: string;
  end: string; // "Present" for the current role
  highlights: string[];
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
    highlights: [
      "Migrating the Ticket Generator web app from Vue.js to Next.js (React, TypeScript), building pages and reusable components for the new codebase.",
      "Built organizer-facing event and guest management features (event creation, guest lists, ticketing flows) end-to-end across frontend and backend.",
      "Integrated Square payments via OAuth so US organizers can connect their own Square accounts and get paid for tickets directly.",
      "Architected a browser-based design tool on Fabric.js (HTML5 Canvas) with dynamic text, image manipulation and a custom undo/redo system.",
      "Built a high-performance bulk QR generation engine and a lightweight vanilla-JS editable data grid that replaced heavy third-party dependencies.",
      "Improved Core Web Vitals and SEO architecture, raising search rankings and cutting load times; added site-wide cache busting so releases reach users immediately.",
      "Building REST APIs on Django + PostgreSQL alongside existing Node.js services.",
    ],
    stack: ["Next.js", "React", "TypeScript", "Vue 3", "Pinia", "Fabric.js", "Node.js", "Django", "PostgreSQL"],
  },
  {
    company: "Cognizant",
    role: "Program Analyst",
    location: "Chennai, India",
    start: "Jul 2020",
    end: "Mar 2022",
    highlights: [
      "Ran day-to-day operations of the enterprise Learning Management System used for global internal training, managing roles and permissions for 10,000+ users.",
      "Automated reporting workflows and curriculum integrations, speeding up delivery of training content to project stakeholders.",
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
