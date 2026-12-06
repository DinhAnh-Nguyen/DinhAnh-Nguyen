// Shared pieces for the profile README's SVGs, matching daniel-nguyen.dev:
// Geist Mono everywhere, ink and paper panels, one red, crosshair marks.
// Text is drawn as glyph paths (each glyph defined once, then <use>d), so every
// reader sees Geist Mono whatever fonts they have, and the files stay small.
import opentype from "opentype.js";
import { readFileSync } from "node:fs";

const dir = new URL("./node_modules/geist/dist/fonts/geist-mono/", import.meta.url);
const load = (file) => {
  const b = readFileSync(new URL(file, dir));
  return opentype.parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength));
};

export const FONTS = {
  regular: load("GeistMono-Regular.ttf"),
  medium: load("GeistMono-Medium.ttf"),
  semibold: load("GeistMono-SemiBold.ttf"),
};

// The site's tokens (src/styles/global.css in DinhAnh-Nguyen.github.io).
export const T = {
  ink: "#0e0e0d",
  paper: "#f1eee4",
  plate: "#faf8f2",
  muted: "#a8a398", // secondary text on ink
  mutedInk: "#5a564c", // secondary text on paper
  body: "#2e2c27", // body text on paper
  accent: "#c4301a",
  lit: "#ff6a4d",
  shade: "#e2ddd0",
  ruleDark: "rgba(241,238,228,0.28)",
  ruleLight: "rgba(14,14,13,0.3)",
};

export const W = 1000;

const r1 = (n) => Math.round(n * 10) / 10;
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function pathData(commands) {
  return commands
    .map((c) =>
      c.type === "Z" ? "Z"
      : c.type === "Q" ? `Q${r1(c.x1)} ${r1(c.y1)} ${r1(c.x)} ${r1(c.y)}`
      : c.type === "C" ? `C${r1(c.x1)} ${r1(c.y1)} ${r1(c.x2)} ${r1(c.y2)} ${r1(c.x)} ${r1(c.y)}`
      : `${c.type}${r1(c.x)} ${r1(c.y)}`,
    )
    .join("");
}

// width of a string; `track` is letter-spacing in em, like the site's CSS
export function measure(str, { size = 16, weight = "regular", track = 0 } = {}) {
  const font = FONTS[weight];
  const glyphs = font.stringToGlyphs(str);
  const adv = glyphs.reduce((n, g) => n + g.advanceWidth, 0) * (size / font.unitsPerEm);
  return adv + track * size * Math.max(0, glyphs.length - 1);
}

// greedy word wrap by measured width
export function wrap(str, max, opts) {
  const lines = [];
  let cur = "";
  for (const w of str.split(/\s+/)) {
    const next = cur ? `${cur} ${w}` : w;
    if (cur && measure(next, opts) > max) {
      lines.push(cur);
      cur = w;
    } else cur = next;
  }
  if (cur) lines.push(cur);
  return lines;
}

export class Doc {
  constructor(w, h, title) {
    Object.assign(this, { w, h, title });
    this.glyphs = new Map();
    this.css = "";
  }

  #glyph(weight, g) {
    const id = `${weight[0]}${g.index}`;
    if (!this.glyphs.has(id)) {
      const d = pathData(g.getPath(0, 0, FONTS[weight].unitsPerEm).commands);
      this.glyphs.set(id, d);
    }
    return id;
  }

  // text as glyph uses; returns markup. Width is available via measure().
  text(str, { x = 0, y = 0, size = 16, weight = "regular", track = 0, fill = T.ink, anchor = "start", opacity, cls } = {}) {
    const font = FONTS[weight];
    const scale = size / font.unitsPerEm;
    const width = measure(str, { size, weight, track });
    let cx = anchor === "end" ? x - width : anchor === "middle" ? x - width / 2 : x;
    const uses = [];
    for (const g of font.stringToGlyphs(str)) {
      if (g.path?.commands?.length) {
        uses.push(`<use href="#${this.#glyph(weight, g)}" transform="translate(${r1(cx)} ${r1(y)}) scale(${+scale.toFixed(4)})"/>`);
      }
      cx += g.advanceWidth * scale + track * size;
    }
    const attrs = [`fill="${fill}"`];
    if (opacity != null) attrs.push(`opacity="${opacity}"`);
    if (cls) attrs.push(`class="${cls}"`);
    return `<g ${attrs.join(" ")}>${uses.join("")}</g>`;
  }

  render(body) {
    const defs = [...this.glyphs].map(([id, d]) => `<path id="${id}" d="${d}"/>`).join("");
    const style = this.css ? `<style>${this.css}</style>` : "";
    return (
      `<svg xmlns="http://www.w3.org/2000/svg" width="${this.w}" height="${this.h}" viewBox="0 0 ${this.w} ${this.h}" role="img" aria-labelledby="t">` +
      `<title id="t">${esc(this.title)}</title>${style}<defs>${defs}</defs>${body}</svg>\n`
    );
  }
}

// the site's crosshair marks, 15px
export const cross = (x, y, color) =>
  `<path d="M${x} ${y - 7.5}V${y + 7.5}M${x - 7.5} ${y}H${x + 7.5}" stroke="${color}" stroke-opacity=".55" fill="none"/>`;

export const crosses = (w, h, color, inset = 24) =>
  [cross(inset, inset, color), cross(w - inset, inset, color), cross(inset, h - inset, color), cross(w - inset, h - inset, color)].join("");

// the site's ↗ link arrow, drawn so it does not depend on a glyph
export const arrow = (x, y, s, color, sw = 2) =>
  `<path d="M${x} ${y + s}L${x + s} ${y}M${x + s * 0.3} ${y}H${x + s}V${y + s * 0.7}" stroke="${color}" stroke-width="${sw}" fill="none" stroke-linecap="square"/>`;

export const rect = (x, y, w, h, attrs = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" ${attrs}/>`;
export const line = (x1, y1, x2, y2, color, sw = 1, opacity) =>
  `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${color}" stroke-width="${sw}"${opacity != null ? ` stroke-opacity="${opacity}"` : ""} fill="none"/>`;
