// Everything the images say (the README text repeats it; keep both in step). Facts come from daniel-nguyen.dev; keep them in step with it.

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

