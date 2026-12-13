// Single source of truth for all portfolio content.
// Edit this file to update the site.

export const profile = {
  name: "Komal Amrutkar",
  firstName: "Komal",
  role: "Frontend Developer",
  subRole: "UI/UX Engineer",
  location: "New York / New Jersey, USA",
  tagline:
    "I design and build fast, accessible, pixel‑perfect interfaces — turning product requirements and complex data into experiences people enjoy using.",
  email: "komalamrutkar@gmail.com",
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/komal-amrutkar-b22a0a74/" },
  ],
  resumeUrl: "/Komal_Amrutkar_Resume.pdf", // file lives in /public
  about: [
    "I'm a frontend-focused engineer with 7+ years across product UI engineering, data-rich dashboards and enterprise application support. Today I'm a UI/UX Engineer at Ninth Wave, a SaaS company in New York, where I build reusable React and TypeScript components and shape the interface from wireframe to production.",
    "My path — from debugging enterprise service-catalog UIs at BMC, to building Elasticsearch-powered search and Kibana visualizations, to owning UI/UX for a SaaS platform — means I care about both how an interface looks and how the data behind it behaves.",
  ],
  stats: [
    { value: "7+", label: "Years in software" },
    { value: "5", label: "Companies" },
    { value: "M.S.", label: "Web Design & IST" },
  ],
};

export const skills: { group: string; items: string[] }[] = [
  {
    group: "Languages & Frameworks",
    items: [
      "JavaScript (ES6+)",
      "TypeScript",
      "React",
      "Next.js",
      "Node.js",
      "Express",
      "Redux / Redux-Saga",
      "React Query",
    ],
  },
  {
    group: "Frontend",
    items: [
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Bootstrap",
      "MUI",
      "AG Grid",
      "Broadridge",
      "Responsive & accessible UI (WCAG/ADA)",
    ],
  },
  {
    group: "Testing & Tooling",
    items: ["Playwright", "Jest", "ESLint", "Webpack", "Vite", "Git", "GitHub Actions", "Jenkins (CI/CD)"],
  },
  {
    group: "APIs & Security",
    items: ["REST APIs", "OAuth 2.0 (PKCE)", "OpenID Connect", "SSO integrations"],
  },
  {
    group: "Data & Viz",
    items: ["Elasticsearch", "Kibana", "Dashboards", "Data visualization"],
  },
  {
    group: "Other",
    items: ["NetSuite SPA development", "Agile / Scrum", "Wireframing & mockups", "Design reviews"],
  },
];

export type Job = {
  company: string;
  role: string;
  period: string;
  context: string;
  highlights: string[];
  stack: string[];
};

export const experience: Job[] = [
  {
    company: "Ninth Wave",
    role: "UI/UX Engineer",
    period: "Jan 2025 — Present",
    context: "SaaS · New York, NY",
    highlights: [
      "Build and maintain reusable, widget-based React and TypeScript components embedded across multiple client portals.",
      "Create and maintain interface design files, wireframes and mockups that define how the product looks and behaves.",
      "Gather and evaluate UI/UX requirements with product managers and engineers; propose design approaches for peer review.",
      "Uphold UI and UX design standards and take part in design, code and product reviews.",
    ],
    stack: ["React", "TypeScript", "Node.js", "AG Grid", "React Query", "Playwright", "OAuth 2.0"],
  },
  {
    company: "Veracity Software (client: UBS)",
    role: "Software Developer",
    period: "Oct 2022 — Dec 2024",
    context: "Advisory Portfolio Management platform · Iselin, NJ",
    highlights: [
      "Built functional React components with TypeScript and Broadridge components to support customized investment-advisory workflows.",
      "Engineered complex, high-volume data grids with AG Grid's enterprise features for portfolio and holdings visualization.",
      "Implemented advanced Redux middleware (redux-saga, redux-persist, redux-state-sync) to manage cross-tab and asynchronous application state.",
    ],
    stack: ["React", "TypeScript", "Redux-Saga", "AG Grid", "Broadridge"],
  },
  {
    company: "Populus Media",
    role: "Software Development Intern",
    period: "May 2022 — Aug 2022",
    context: "Healthcare AdTech · Princeton, NJ",
    highlights: [
      "Built user interfaces and backend processes for a Keyword Analytics and taxonomy management solution.",
      "Created custom Kibana widgets backed by Elasticsearch and a healthcare taxonomy database.",
      "Migrated and integrated those widgets into an internal web application platform.",
    ],
    stack: ["React", "Next.js", "TypeScript", "Elasticsearch", "Kibana", "REST APIs"],
  },
  {
    company: "BMC Software",
    role: "Associate Technical Support Analyst II",
    period: "Dec 2017 — Oct 2019",
    context: "Enterprise SaaS · Pune, India",
    highlights: [
      "Owned end-to-end debugging of complex issues in BMC Remedy SRM and MyIT through root-cause analysis.",
      "Fixed frontend issues across forms, service catalog items and UI behavior.",
      "Recommended workflow and application customizations to meet customer requirements.",
    ],
    stack: ["Remedy SRM", "MyIT", "Frontend debugging"],
  },
  {
    company: "Nityo Infotech (client: BMC)",
    role: "Software Developer Intern",
    period: "Sep 2016 — Dec 2017",
    context: "IT Consulting · Pune, India",
    highlights: [
      "Resolved application and frontend issues in Remedy SRM and MyIT.",
      "Configured user roles, permissions and access controls across Remedy applications.",
    ],
    stack: ["Remedy", "Troubleshooting", "Access control"],
  },
];

export type Project = {
  title: string;
  org: string;
  summary: string;
  tags: string[];
  href?: string;
};

export const projects: Project[] = [
  {
    title: "SaaS UI Component Library",
    org: "Ninth Wave",
    summary:
      "A library of reusable React and TypeScript components and interface patterns, designed from wireframes through production and aligned to the product's UI/UX standards.",
    tags: ["React", "TypeScript", "Design system"],
  },
  {
    title: "Keyword Analytics & Taxonomy Explorer",
    org: "Populus Media",
    summary:
      "Search-driven analytics for healthcare keyword data: a taxonomy database, Elasticsearch-powered search and custom Kibana visualizations embedded in an internal web app.",
    tags: ["Elasticsearch", "Kibana", "UI"],
  },
  {
    title: "Advisory Portfolio Management",
    org: "UBS (via Veracity Software)",
    summary:
      "A scalable portfolio construction and oversight platform for advisory clients: React and Broadridge components, high-volume AG Grid holdings views and cross-tab Redux state.",
    tags: ["React", "AG Grid", "Redux-Saga"],
  },
  {
    title: "Enterprise Service Catalog UI",
    org: "BMC Software",
    summary:
      "Diagnosis and fixes for forms, service-catalog items and UI behavior in BMC Remedy SRM and MyIT, used by enterprise customers worldwide.",
    tags: ["Enterprise UI", "Debugging", "Workflows"],
  },
];

export const education = [
  {
    degree: "M.S., Information Systems Technology",
    focus: "Internet & Web Page Design",
    school: "Wilmington University",
    period: "2020 — 2022",
  },
  {
    degree: "B.E., Information Technology",
    focus: "Engineering",
    school: "Savitribai Phule Pune University",
    period: "2011 — 2015",
  },
];

export const nav = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "work", label: "Work" },
  { id: "contact", label: "Contact" },
];
