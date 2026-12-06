// Draws every image the profile README uses into assets/readme/.
// Run: npm install && npm run build
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { Doc, T, W, measure, wrap, cross, crosses, arrow, rect, line } from "./lib.mjs";
import { hero, buttons, projects } from "./content.mjs";

const out = new URL("../../assets/readme/", import.meta.url);
mkdirSync(out, { recursive: true });
const save = (name, svg) => writeFileSync(new URL(`${name}${SUFFIX}.svg`, out), svg);

const MONO = `font-family="Geist Mono, ui-monospace, Consolas, monospace"`;
// one variant per GitHub theme, on GitHub's own page colors so panels sit flush
const THEMES = {
  dark: { bg: "#0d1117", fg: T.paper, muted: T.muted, mark: T.lit, rule: T.ruleDark },
  light: { bg: "#ffffff", fg: T.ink, muted: T.mutedInk, mark: T.accent, rule: T.ruleLight },
};
let C = THEMES.dark, SUFFIX = "";
const NO_MOTION = "@media (prefers-reduced-motion: reduce){*{animation:none!important}}";

// ---------------------------------------------------------------- hero

function drawHero() {
  const H = 416;
  const d = new Doc(W, H, "Daniel Nguyen, software engineer");
  const parts = [rect(0, 0, W, H, `fill="${C.bg}"`)];

  // faint code behind everything, like the site's backdrop
  const code = [
    "app.post('/webhook/github', async (req, res) => {",
    "  const pr = Body.parse(req.body);",
    "  if (!pr.merged) return res.status(204).end();",
    "  await db.insert(pulls).values(pr)",
    "    .onConflictDoNothing();",
    "  res.status(202).end();",
    "});",
    "",
    "function isAwake(h: House) {",
    "  const days = (Date.now() - h.lastNote) / 864e5;",
    "  return days < h.keepInTouch;",
    "}",
    "",
    "useFrame((_, dt) => {",
    "  city.current.rotation.y += dt * 0.05;",
    "});",
    "",
    "export const useCity = create((set) => ({",
    "  level: 1, xp: 0,",
    "  gain: (n) => set((s) => ({ xp: s.xp + n })),",
    "}));",
  ];
  const back = code
    .map((l, i) => (l && 96 + i * 17 < 356 ? `<text x="640" y="${96 + i * 17}">${l.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")}</text>` : ""))
    .join("");
  parts.push(`<g ${MONO} font-size="11" fill="${C.fg}" opacity=".07" xml:space="preserve">${back}</g>`);

  // frame
  parts.push(line(0, 64, W, 64, C.rule), line(0, 368, W, 368, C.rule));

  // top bar
  parts.push(d.text("DN", { x: 0, y: 42, size: 15, weight: "semibold", track: 0.06, fill: C.fg }));
  parts.push(d.text("_", { x: measure("DN", { size: 15, weight: "semibold", track: 0.06 }) + 1, y: 42, size: 15, weight: "semibold", fill: C.mark, cls: "cur" }));
  parts.push(d.text("DANIEL-NGUYEN.DEV", { x: W, y: 41, size: 12, track: 0.08, fill: C.muted, anchor: "end" }));

  // eyebrow and name
  parts.push(d.text(hero.eyebrow, { x: 0, y: 118, size: 14, fill: C.muted }));
  parts.push(d.text("_", { x: measure(hero.eyebrow, { size: 14 }) + 2, y: 118, size: 14, fill: C.mark, cls: "cur" }));
  const name = { size: 100, weight: "semibold", track: -0.035, fill: C.fg };
  parts.push(d.text(hero.first, { ...name, x: -4, y: 226 }));
  parts.push(d.text(hero.last, { ...name, x: -4, y: 321 }));

  // ticker band
  const tick = { size: 12, track: 0.08 };
  const sep = "  /  ";
  let tx = 0;
  const seq = [];
  for (const item of hero.ticker) {
    const label = item.toUpperCase();
    seq.push(d.text(label, { ...tick, x: tx, y: 397, fill: C.fg }));
    tx += measure(label, tick) + tick.track * tick.size;
    seq.push(d.text(sep, { ...tick, x: tx, y: 397, fill: C.muted }));
    tx += measure(sep, tick) + tick.track * tick.size;
  }
  const seqW = Math.round(tx);
  parts.push(`<clipPath id="band"><rect x="0" y="369" width="${W}" height="47"/></clipPath>`);
  parts.push(`<g clip-path="url(#band)"><g class="tick"><g>${seq.join("")}</g><g transform="translate(${seqW} 0)">${seq.join("")}</g><g transform="translate(${seqW * 2} 0)">${seq.join("")}</g></g></g>`);

  d.css =
    `@keyframes blink{50%{opacity:0}}.cur{animation:blink 1.1s steps(1) infinite}` +
    `@keyframes tick{from{transform:translateX(0)}to{transform:translateX(-${seqW}px)}}.tick{animation:tick 40s linear infinite}` +
    NO_MOTION;
  save("hero", d.render(parts.join("")));
}

// ---------------------------------------------------------------- buttons

function drawButtons() {
  // all four share one size so the row spreads evenly at width="24%" in the README
  const w = 240, h = 44;
  const t = { size: 13, track: 0.06, weight: "medium" };
  for (const b of buttons) {
    const label = b.label.toUpperCase();
    const tw = measure(label, t);
    const x0 = (w - (tw + 12 + 10)) / 2; // centre label + arrow
    const d = new Doc(w, h, b.label);
    const fg = b.primary ? T.paper : C.fg;
    const box = b.primary
      ? rect(0, 0, w, h, `fill="${T.accent}"`)
      : rect(0.75, 0.75, w - 1.5, h - 1.5, `fill="${C.bg}" stroke="${C.fg}" stroke-width="1.5"`);
    save(b.file, d.render(box + d.text(label, { ...t, x: x0, y: 27, fill: fg }) + arrow(x0 + tw + 12, 17, 10, fg, 1.6)));
  }
}

// ---------------------------------------------------------------- section heads

function drawHead(file, { n, of, title }) {
  const H = 168;
  const bg = C.bg, fg = C.fg, muted = C.muted;
  const d = new Doc(W, H, title);
  const lab = { size: 13, track: 0.08 };
  const num = String(n).padStart(2, "0");
  const tail = ` / ${String(of).padStart(2, "0")}`;
  const nw = measure(num, { ...lab, weight: "semibold" }) + lab.track * lab.size;
  const lw = nw + measure(tail, lab);
  const parts = [
    rect(0, 0, W, H, `fill="${bg}"`),
    d.text(num, { ...lab, weight: "semibold", x: 0, y: 60, fill: C.mark }),
    d.text(tail, { ...lab, x: nw, y: 60, fill: muted }),
    line(lw + 16, 55.5, W, 55.5, C.rule),
    d.text(title.toUpperCase(), { x: -4, y: 136, size: 64, weight: "semibold", track: -0.035, fill: fg }),
  ];
  save(file, d.render(parts.join("")));
}

// ---------------------------------------------------------------- project figures

// a few houses on an isometric grid: lit windows are people you are in touch with
function city(d, cx, cy) {
  const s = 34;
  const P = (x, y, z) => `${(cx + (x - y) * s * 0.866).toFixed(1)} ${(cy + (x + y) * s * 0.5 - z * s).toFixed(1)}`;
  const poly = (pts, attrs) => `<path d="M${pts.map((p) => P(...p)).join("L")}Z" ${attrs}/>`;
  const stroke = `stroke="${T.ink}" stroke-width="1.4" stroke-linejoin="round"`;
  const out = [poly([[-0.4, -0.4, 0], [3.2, -0.4, 0], [3.2, 3.2, 0], [-0.4, 3.2, 0]], `fill="none" stroke="${T.mutedInk}" stroke-dasharray="3 4"`)];
  const houses = [
    { x: 0, y: 0, awake: true },
    { x: 1.9, y: 0, awake: false },
    { x: 0, y: 1.9, awake: true },
    { x: 1.9, y: 1.9, awake: true },
  ];
  const h = 0.85, r = 1.4;
  for (const o of houses.sort((a, b) => a.x + a.y - (b.x + b.y))) {
    const at = (x, y, z) => [o.x + x, o.y + y, z];
    const win = o.awake ? T.lit : T.ink;
    out.push(poly([at(1, 0, 0), at(1, 1, 0), at(1, 1, h), at(1, 0, h)], `fill="${T.shade}" ${stroke}`));
    out.push(poly([at(1, 0, h), at(1, 1, h), at(1, 0.5, r)], `fill="${T.shade}" ${stroke}`));
    out.push(poly([at(0, 1, 0), at(1, 1, 0), at(1, 1, h), at(0, 1, h)], `fill="${T.paper}" ${stroke}`));
    out.push(poly([at(0, 1, h), at(1, 1, h), at(1, 0.5, r), at(0, 0.5, r)], `fill="${T.ink}" ${stroke}`));
    for (const wx of [0.18, 0.58]) out.push(poly([at(wx, 1, 0.32), at(wx + 0.24, 1, 0.32), at(wx + 0.24, 1, 0.6), at(wx, 1, 0.6)], `fill="${win}" stroke="${T.ink}" stroke-width="1"`));
    out.push(poly([at(1, 0.38, 0), at(1, 0.62, 0), at(1, 0.62, 0.45), at(1, 0.38, 0.45)], `fill="${T.ink}"`));
    if (!o.awake) {
      const [zx, zy] = P(o.x + 1.1, o.y + 0.2, r + 0.35).split(" ").map(Number);
      out.push(d.text("z", { x: zx, y: zy, size: 13, weight: "semibold", fill: T.mutedInk }));
      out.push(d.text("z", { x: zx + 9, y: zy - 10, size: 10, weight: "semibold", fill: T.mutedInk }));
    }
  }
  return out.join("");
}

// Linear and GitHub webhooks into one Postgres table
function pipeline(d, x0, y0) {
  const box = (x, y, w, label, fill = T.paper, fg = T.ink) =>
    rect(x, y, w, 30, `fill="${fill}" stroke="${T.ink}" stroke-width="1.4"`) +
    d.text(label, { x: x + w / 2, y: y + 19.5, size: 11, weight: "semibold", track: 0.04, fill: fg, anchor: "middle" });
  const head = (x, y, ang) => {
    const a = (ang * Math.PI) / 180, l = 7;
    const p = (da) => `${(x - l * Math.cos(a + da)).toFixed(1)} ${(y - l * Math.sin(a + da)).toFixed(1)}`;
    return `<path d="M${p(0.45)}L${x} ${y}L${p(-0.45)}" stroke="${T.ink}" stroke-width="1.4" fill="none"/>`;
  };
  const conn = (x1, y1, x2, y2) => line(x1, y1, x2, y2, T.ink, 1.4) + head(x2, y2, (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI);
  return [
    box(x0, y0, 104, "LINEAR"),
    box(x0 + 128, y0, 104, "GITHUB"),
    conn(x0 + 52, y0 + 30, x0 + 92, y0 + 60),
    conn(x0 + 180, y0 + 30, x0 + 140, y0 + 60),
    box(x0 + 26, y0 + 60, 180, "POST /webhook"),
    conn(x0 + 116, y0 + 90, x0 + 116, y0 + 118),
    box(x0 + 56, y0 + 118, 120, "POSTGRES", T.accent, T.paper),
    d.text("unique keys: no dupes", { x: x0 + 116, y: y0 + 158, size: 10, fill: T.mutedInk, anchor: "middle" }),
  ].join("");
}

// ---------------------------------------------------------------- project cards

function drawCard(p, i) {
  const H = 252;
  const d = new Doc(W, H, `${p.title} project card`);
  const parts = [rect(0, 0, W, H, `fill="${C.bg}"`), line(0, H - 0.5, W, H - 0.5, C.rule)];
  parts.push(d.text(p.added, { x: 0, y: 62, size: 13, track: 0.06, fill: C.mark }));
  parts.push(d.text(p.title.toUpperCase(), { x: 148, y: 70, size: 40, weight: "semibold", track: -0.02, fill: C.fg }));
  parts.push(arrow(600, 42, 24, C.fg, 2.5));
  // only a label: the description and stack are README text, so they appear once
  const cta = { size: 12, track: 0.08, weight: "medium" };
  parts.push(d.text("CASE STUDY", { ...cta, x: 150, y: 112, fill: C.muted }));
  parts.push(arrow(150 + measure("CASE STUDY", cta) + 10, 103, 9, C.muted, 1.4));

  // figure plate
  const fx = W - 262 - 1, fy = 24, fw = 262, fh = 204;
  parts.push(rect(fx, fy, fw, fh, `fill="${T.plate}" stroke="${T.ink}" stroke-width="1.4"`));
  parts.push(d.text(`FIG. ${String(i + 1).padStart(2, "0")}`, { x: fx + 12, y: fy + 20, size: 10, track: 0.08, fill: T.mutedInk }));
  parts.push(p.figure === "city" ? city(d, fx + fw / 2, fy + 74) : pipeline(d, fx + 15, fy + 36));
  save(p.file, d.render(parts.join("")));
}

for (const [name, theme] of Object.entries(THEMES)) {
  C = theme;
  SUFFIX = name === "dark" ? "" : "-light";
  drawHero();
  drawButtons();
  drawHead("heading-work", { n: 1, of: 2, title: "Selected work" });
  drawHead("heading-experience", { n: 2, of: 2, title: "Experience" });
  projects.forEach(drawCard);
}
console.log("drew", 2 * (1 + buttons.length + 2 + projects.length), "images into assets/readme/");

// GitHub caches README images for minutes under the same URL, so a changed image can
// show up stale next to a new README. Stamp each image link with a hash of the file's
// contents: when the drawing changes, the URL changes, and browsers fetch it fresh.
{
  const root = new URL("../../", import.meta.url);
  const readmeUrl = new URL("README.md", root);
  const before = readFileSync(readmeUrl, "utf8");
  const after = before.replace(/(src|srcset)="(assets\/readme\/[^"?]+\.svg)(\?v=[0-9a-f]+)?"/g, (_, attr, path) => {
    const hash = createHash("sha256").update(readFileSync(new URL(path, root))).digest("hex").slice(0, 8);
    return `${attr}="${path}?v=${hash}"`;
  });
  if (after !== before) writeFileSync(readmeUrl, after);
  console.log(after !== before ? "updated README image links" : "README image links already current");
}
