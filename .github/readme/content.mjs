// Everything the images say. Facts come from daniel-nguyen.dev; keep them in step with it.

export const SITE = "https://daniel-nguyen.dev";

export const hero = {
  eyebrow: "> hello, world",
  first: "DANIEL",
  last: "NGUYEN",
  tagline: "Software engineer in Calgary building web apps and AI-powered tools, from the 3D interface down to the database.",
  spec: [
    ["Role", "Software engineer"],
    ["Base", "Calgary, AB"],
    ["Stack", "TypeScript, React, Postgres"],
    ["Latest", "Connecton, 2026-10"],
    ["Shipped", "250+ PRs in two months"],
  ],
  ticker: ["TypeScript", "React", "Next.js", "Node.js", "Express", "PostgreSQL", "Supabase", "GraphQL", "three.js", "Drizzle", "Docker"],
};

export const buttons = [
  { file: "btn-site", label: "daniel-nguyen.dev", href: SITE, primary: true },
  { file: "btn-resume", label: "Resume", href: `${SITE}/DanielNguyen_Resume.pdf` },
  { file: "btn-linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/dinhanh-nguyen/" },
  { file: "btn-contact", label: "Get in touch", href: `${SITE}/#contact` },
];

export const projects = [
  {
    file: "card-connecton",
    title: "Connecton",
    added: "2026-10",
    year: "2026",
    summary: "A 3D isometric city where every person you care about lives in a house. It remembers their birthdays, favorites and wishes, reminds you in time and drafts the message.",
    stack: ["React 19", "three.js", "Supabase", "Tailwind", "PWA", "Gemini"],
    href: `${SITE}/projects/connecton/`,
    figure: "city",
  },
  {
    file: "card-impact-tracker",
    title: "Impact Tracker",
    added: "2026-09",
    year: "2026",
    summary: "A webhook service that turns Linear tickets and merged GitHub pull requests into a Postgres record of what a team shipped.",
    stack: ["TypeScript", "Express 5", "Drizzle ORM", "PostgreSQL", "Webhooks"],
    href: `${SITE}/projects/impact-tracker/`,
    figure: "pipeline",
  },
];

export const experience = [
  {
    when: "2025-08 / 2026-10",
    title: "Software Developer",
    where: "Webvar/MaxTech, Calgary, AB",
    what: "Led the ground-up build of Helm, a multi-tenant security control plane on CrowdStrike Falcon, with React 19, Hono, tRPC 11 and Drizzle. Merged 250+ pull requests in a two-month launch window.",
  },
  {
    when: "2025-02 / 2025-08",
    title: "Front-end Developer",
    where: "Empowered Futures, Calgary, AB",
    what: "Turned wireframes into accessible React components, raising accessibility scores to 98%. Tuned queries with GraphQL and Prisma and containerized the app with Docker.",
  },
  {
    when: "2024-11 / 2025-07",
    title: "Full-stack Developer",
    where: "New Idea Machine, Calgary, AB",
    what: "Built a real-time contractor management system with React and Firebase, and a reusable component library that improved frontend performance by 30%.",
  },
  {
    when: "2024-08 / 2025-01",
    title: "Web Developer",
    where: "Inclucity Calgary, Calgary, AB",
    what: "Redesigned the organization's website for mobile and cross-browser support, to WCAG accessibility standards.",
  },
];
