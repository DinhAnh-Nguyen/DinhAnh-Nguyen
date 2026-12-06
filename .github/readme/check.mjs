// Checks the README against the drawn images: every image exists, has alt text,
// is a well-formed SVG with a <title>, and stays small. Exits 1 on any problem.
import { readFileSync, existsSync, statSync } from "node:fs";

const root = new URL("../../", import.meta.url);
const readme = readFileSync(new URL("README.md", root), "utf8");
const problems = [];

const imgs = [...readme.matchAll(/<img\b[^>]*>/g)].map((m) => m[0]);
if (!imgs.length) problems.push("README has no images");

for (const tag of imgs) {
  const src = tag.match(/src="([^"]+)"/)?.[1];
  const alt = tag.match(/alt="([^"]*)"/)?.[1];
  if (!src) { problems.push(`image without src: ${tag}`); continue; }
  // spacer-* images only hold a column open, so they are decorative and take alt=""
  if (!alt?.trim() && !src.includes("/spacer-")) problems.push(`${src}: missing alt text`);
  if (/^https?:/.test(src)) continue;
  const file = new URL(src.split("?")[0], root);
  if (!existsSync(file)) { problems.push(`${src}: file missing (run npm run build)`); continue; }
  const svg = readFileSync(file, "utf8");
  const kb = statSync(file).size / 1024;
  if (kb > 200) problems.push(`${src}: ${kb.toFixed(0)} KB, over 200 KB`);
  if (!/^<svg [^>]*viewBox=/.test(svg) || !svg.trimEnd().endsWith("</svg>")) problems.push(`${src}: not a well-formed svg`);
  if (!/<title id="t">[^<]+<\/title>/.test(svg)) problems.push(`${src}: no <title>`);
  if (/NaN|undefined/.test(svg)) problems.push(`${src}: contains NaN or undefined`);
  for (const [, id] of svg.matchAll(/href="#([^"]+)"/g)) {
    if (!svg.includes(`id="${id}"`)) { problems.push(`${src}: <use> points at missing #${id}`); break; }
  }
}

// every light-theme <source> must exist too
for (const [, src] of readme.matchAll(/srcset="([^"]+)"/g)) {
  if (!existsSync(new URL(src.split("?")[0], root))) problems.push(`${src}: file missing (run npm run build)`);
}

for (const [, href] of readme.matchAll(/href="([^"]+)"/g)) {
  if (!/^(https:|mailto:|#)/.test(href) && !existsSync(new URL(href, root))) problems.push(`link to missing path: ${href}`);
}

if (problems.length) {
  console.error(problems.map((p) => `not ok  ${p}`).join("\n"));
  process.exit(1);
}
console.log(`ok  ${imgs.length} images checked`);
