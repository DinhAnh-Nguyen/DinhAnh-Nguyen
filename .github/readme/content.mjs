// Everything the images say (the README text repeats it; keep both in step). Facts come from daniel-nguyen.dev; keep them in step with it.

export const SITE = "https://daniel-nguyen.dev";

export const hero = {
  eyebrow: "> hello, world",
  first: "DANIEL",
  last: "NGUYEN",
  ticker: ["TypeScript", "React", "Next.js", "Node.js", "Express", "PostgreSQL", "Supabase", "GraphQL", "three.js", "Drizzle", "Docker"],
};

export const buttons = [
  { file: "btn-site", label: "daniel-nguyen.dev", short: "Site", href: SITE, primary: true },
  { file: "btn-resume", label: "Resume", short: "Resume", href: `${SITE}/DanielNguyen_Resume.pdf` },
  { file: "btn-linkedin", label: "LinkedIn", short: "LinkedIn", href: "https://www.linkedin.com/in/dinhanh-nguyen/" },
  { file: "btn-contact", label: "Get in touch", short: "Contact", href: `${SITE}/#contact` },
];

export const projects = [
  {
    file: "card-connecton",
    title: "Connecton",
    added: "2026-10",
    href: `${SITE}/projects/connecton/`,
    figure: "city",
  },
  {
    file: "card-impact-tracker",
    title: "Impact Tracker",
    added: "2026-09",
    href: `${SITE}/projects/impact-tracker/`,
    figure: "pipeline",
  },
];

