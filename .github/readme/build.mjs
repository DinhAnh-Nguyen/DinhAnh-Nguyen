// Draws every image the profile README uses into assets/readme/.
// Run: npm install && npm run build
import { mkdirSync, writeFileSync } from "node:fs";
import { Doc, T, W, measure, wrap, cross, crosses, arrow, rect, line } from "./lib.mjs";
import { hero, buttons, projects, experience } from "./content.mjs";

const out = new URL("../../assets/readme/", import.meta.url);
mkdirSync(out, { recursive: true });
const save = (name, svg) => writeFileSync(new URL(`${name}.svg`, out), svg);

const MONO = `font-family="Geist Mono, ui-monospace, Consolas, monospace"`;
const NO_MOTION = "@media (prefers-reduced-motion: reduce){*{animation:none!important}}";

// ---------------------------------------------------------------- hero

function drawHero() {
  const H = 504;
  const d = new Doc(W, H, `Daniel Nguyen. ${hero.tagline}`);
  const parts = [rect(0, 0, W, H, `fill="${T.ink}"`)];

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
    .map((l, i) => (l ? `<text x="560" y="${96 + i * 17}">${l.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")}</text>` : ""))
    .join("");
  parts.push(`<g ${MONO} font-size="11" fill="${T.paper}" opacity=".07" xml:space="preserve">${back}</g>`);

  // frame
  parts.push(line(0, 64, W, 64, T.ruleDark), line(0, 456, W, 456, T.ruleDark));
  parts.push(cross(24, 64, T.paper), cross(976, 64, T.paper), cross(24, 456, T.paper), cross(976, 456, T.paper));

  // top bar
  parts.push(d.text("DN", { x: 48, y: 42, size: 15, weight: "semibold", track: 0.06, fill: T.paper }));
  parts.push(d.text("_", { x: 48 + measure("DN", { size: 15, weight: "semibold", track: 0.06 }) + 1, y: 42, size: 15, weight: "semibold", fill: T.lit, cls: "cur" }));
  parts.push(d.text("DANIEL-NGUYEN.DEV", { x: 952, y: 41, size: 12, track: 0.08, fill: T.muted, anchor: "end" }));

  // eyebrow, name, tagline
  parts.push(d.text(hero.eyebrow, { x: 48, y: 118, size: 14, fill: T.muted }));
  parts.push(d.text("_", { x: 48 + measure(hero.eyebrow, { size: 14 }) + 2, y: 118, size: 14, fill: T.lit, cls: "cur" }));
  const name = { size: 100, weight: "semibold", track: -0.035, fill: T.paper };
  parts.push(d.text(hero.first, { ...name, x: 44, y: 226 }));
  parts.push(d.text(hero.last, { ...name, x: 44, y: 321 }));
  wrap(hero.tagline, 500, { size: 15 }).forEach((l, i) => parts.push(d.text(l, { x: 48, y: 372 + i * 24, size: 15, fill: T.paper, opacity: 0.88 })));

  // spec table, like the site's .spec tables
  const sx = 600, sy = 106, sw = 352, rh = 44, th = 104;
  parts.push(rect(sx, sy, sw, rh * hero.spec.length, `fill="${T.ink}" stroke="${T.paper}" stroke-opacity=".5"`));
  parts.push(line(sx + th, sy, sx + th, sy + rh * hero.spec.length, T.paper, 1, 0.5));
  hero.spec.forEach(([k, v], i) => {
    const y = sy + i * rh;
    if (i) parts.push(line(sx, y, sx + sw, y, T.paper, 1, 0.5));
    parts.push(d.text(k.toUpperCase(), { x: sx + 14, y: y + 27, size: 11, track: 0.06, fill: T.muted }));
    parts.push(d.text(v, { x: sx + th + 14, y: y + 27, size: 13, fill: T.paper }));
  });

  // ticker band
  const tick = { size: 12, track: 0.08 };
  const sep = "  /  ";
  let tx = 0;
  const seq = [];
  for (const item of hero.ticker) {
    const label = item.toUpperCase();
    seq.push(d.text(label, { ...tick, x: tx, y: 485, fill: T.paper }));
    tx += measure(label, tick) + tick.track * tick.size;
    seq.push(d.text(sep, { ...tick, x: tx, y: 485, fill: T.muted }));
    tx += measure(sep, tick) + tick.track * tick.size;
  }
  const seqW = Math.round(tx);
  parts.push(`<clipPath id="band"><rect x="0" y="457" width="${W}" height="47"/></clipPath>`);
  parts.push(`<g clip-path="url(#band)"><g class="tick"><g>${seq.join("")}</g><g transform="translate(${seqW} 0)">${seq.join("")}</g><g transform="translate(${seqW * 2} 0)">${seq.join("")}</g></g></g>`);

  d.css =
    `@keyframes blink{50%{opacity:0}}.cur{animation:blink 1.1s steps(1) infinite}` +
    `@keyframes tick{from{transform:translateX(0)}to{transform:translateX(-${seqW}px)}}.tick{animation:tick 40s linear infinite}` +
    NO_MOTION;
  save("hero", d.render(parts.join("")));
}

// ---------------------------------------------------------------- buttons

function drawButtons() {
  for (const b of buttons) {
    const t = { size: 13, track: 0.06, weight: "medium" };
    const label = b.label.toUpperCase();
    const tw = measure(label, t);
    const w = Math.ceil(22 + tw + 12 + 10 + 20), h = 44;
    const d = new Doc(w, h, b.label);
    const fg = T.paper;
    const box = b.primary
      ? rect(0, 0, w, h, `fill="${T.accent}"`)
      : rect(0.75, 0.75, w - 1.5, h - 1.5, `fill="${T.ink}" stroke="${T.paper}" stroke-width="1.5"`);
    save(b.file, d.render(box + d.text(label, { ...t, x: 22, y: 27, fill: fg }) + arrow(22 + tw + 12, 17, 10, fg, 1.6)));
  }
}

// ---------------------------------------------------------------- section heads

function drawHead(file, { n, of, title, dark }) {
  const H = 168;
  const bg = dark ? T.ink : T.paper, fg = dark ? T.paper : T.ink, muted = dark ? T.muted : T.mutedInk;
  const d = new Doc(W, H, title);
  const lab = { size: 13, track: 0.08 };
  const num = String(n).padStart(2, "0");
  const tail = ` / ${String(of).padStart(2, "0")}`;
  const nw = measure(num, { ...lab, weight: "semibold" }) + lab.track * lab.size;
  const lw = nw + measure(tail, lab);
  const parts = [
    rect(0, 0, W, H, `fill="${bg}"`),
    crosses(W, H, fg),
    d.text(num, { ...lab, weight: "semibold", x: 48, y: 60, fill: dark ? T.lit : T.accent }),
    d.text(tail, { ...lab, x: 48 + nw, y: 60, fill: muted }),
    line(48 + lw + 16, 55.5, 952, 55.5, dark ? T.ruleDark : T.ruleLight),
    d.text(title.toUpperCase(), { x: 44, y: 136, size: 64, weight: "semibold", track: -0.035, fill: fg }),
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
  const d = new Doc(W, H, `${p.title}: ${p.summary}`);
  const parts = [rect(0, 0, W, H, `fill="${T.paper}"`), line(48, H - 0.5, 952, H - 0.5, T.ruleLight)];
  parts.push(d.text(p.added, { x: 48, y: 62, size: 13, track: 0.06, fill: T.accent }));
  parts.push(d.text(p.title.toUpperCase(), { x: 196, y: 70, size: 40, weight: "semibold", track: -0.02, fill: T.ink }));
  parts.push(arrow(626, 42, 24, T.ink, 2.5));
  const lines = wrap(p.summary, 440, { size: 14 });
  lines.forEach((l, j) => parts.push(d.text(l, { x: 198, y: 108 + j * 23, size: 14, fill: T.body })));
  const meta = `${p.year}  ${p.stack.join(" / ")}`;
  wrap(meta, 440, { size: 12 }).forEach((l, j) => parts.push(d.text(l, { x: 198, y: 108 + lines.length * 23 + 18 + j * 19, size: 12, fill: T.mutedInk })));

  // figure plate
  const fx = 690, fy = 24, fw = 262, fh = 204;
  parts.push(rect(fx, fy, fw, fh, `fill="${T.plate}" stroke="${T.ink}" stroke-width="1.4"`));
  parts.push(d.text(`FIG. ${String(i + 1).padStart(2, "0")}`, { x: fx + 12, y: fy + 20, size: 10, track: 0.08, fill: T.mutedInk }));
  parts.push(p.figure === "city" ? city(d, fx + fw / 2, fy + 74) : pipeline(d, fx + 15, fy + 36));
  save(p.file, d.render(parts.join("")));
}

// ---------------------------------------------------------------- experience

function drawExperience() {
  const body = { size: 13 };
  const rows = experience.map((e) => ({ ...e, lines: wrap(e.what, 680, body) }));
  const rowH = (r) => 92 + r.lines.length * 21;
  const H = rows.reduce((n, r) => n + rowH(r), 0) + 32;
  const d = new Doc(W, H, `Experience: ${experience.map((e) => `${e.title} at ${e.where}, ${e.when}`).join("; ")}`);
  const parts = [rect(0, 0, W, H, `fill="${T.ink}"`), crosses(W, H, T.paper)];
  let y = 8;
  rows.forEach((r, i) => {
    if (i) parts.push(line(48, y + 0.5, 952, y + 0.5, T.ruleDark));
    parts.push(d.text(r.when, { x: 48, y: y + 44, size: 12, track: 0.04, fill: T.lit }));
    parts.push(d.text(r.title.toUpperCase(), { x: 260, y: y + 46, size: 24, weight: "semibold", track: -0.01, fill: T.paper }));
    parts.push(d.text(r.where, { x: 260, y: y + 70, size: 12, fill: T.muted }));
    r.lines.forEach((l, j) => parts.push(d.text(l, { ...body, x: 260, y: y + 98 + j * 21, fill: T.paper, opacity: 0.88 })));
    y += rowH(r);
  });
  save("experience", d.render(parts.join("")));
}

drawHero();
drawButtons();
drawHead("heading-work", { n: 1, of: 2, title: "Selected work", dark: false });
drawHead("heading-experience", { n: 2, of: 2, title: "Experience", dark: true });
projects.forEach(drawCard);
drawExperience();
console.log("drew", 1 + buttons.length + 2 + projects.length + 1, "images into assets/readme/");
