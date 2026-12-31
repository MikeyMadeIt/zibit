// Zibit "halftone bit waves" background generator.
//
// Original artwork generated for Zibit from Michael's halftone reference
// direction (flowing dot-density waves), recolored to the Zibit system:
// navy/teal/blue/coral in dark, cream/blue/teal in light. No reference
// image, code, or palette was copied. Dot diameter + opacity follow a
// smooth wave field (corner blobs + diagonal flow bands), so dots grow in
// the dense crests and dissolve to pinpoints in the calm centre.
// Run: node tools/generate-background.mjs
import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const W = 1680, H = 1050, STEP = 8; // v55: finer + closer dots, lower opacity

const THEMES = {
  dark: {
    // blue -> teal across the wave, cream/coral/amber sparkle accents
    ramp: ['#2b4f8f', '#2f6aa8', '#2f86b8', '#2ba3b8', '#2bc4b4', '#2ee6d6'],
    accents: ['#ff6b81', '#ffd166', '#fff6e5'],
    opacity: i => 0.12 + 0.48 * i,
  },
  light: {
    ramp: ['#7fa8d8', '#5b8cc9', '#3f74ba', '#2b6aa8', '#177a8f', '#0b8f7d'],
    accents: ['#d63d57', '#9a6400', '#2563c9'],
    opacity: i => 0.09 + 0.40 * i,
  },
};

const clamp01 = v => Math.max(0, Math.min(1, v));
const smooth = v => { v = clamp01(v); return v * v * (3 - 2 * v); };

// Elliptical blob falloff in normalized coordinates.
function blob(u, v, cu, cv, ru, rv) {
  const d = Math.hypot((u - cu) / ru, (v - cv) / rv);
  return Math.pow(smooth(1 - d), 1.25);
}

// Wave field: dense crests top-right + bottom-left/bottom, a soft left
// shoulder, and diagonal flow bands that only strengthen existing crests
// (so the centre stays calm for reading).
function intensity(u, v) {
  let i = Math.max(
    blob(u, v, 1.00, 0.00, 0.62, 0.56),
    0.92 * blob(u, v, 0.70, -0.06, 0.46, 0.42),
    0.90 * blob(u, v, 0.00, 1.00, 0.52, 0.46),
    0.66 * blob(u, v, 0.40, 1.04, 0.50, 0.42),
    0.46 * blob(u, v, -0.04, 0.30, 0.38, 0.46),
    0.40 * blob(u, v, 1.04, 0.64, 0.36, 0.48),
  );
  const phase = u * 1.18 + v * 0.88;
  const band = Math.pow(0.5 + 0.5 * Math.sin(phase * Math.PI * 2 * 1.35 - 1.15), 5);
  i += band * 0.34 * smooth(i * 2.2);
  // Gentle calm-centre dip so hero text/cards sit on quiet ground.
  const centre = Math.hypot((u - 0.46) / 0.52, (v - 0.46) / 0.50);
  i *= 0.78 + 0.22 * smooth(centre);
  return clamp01(i);
}

// Deterministic hash for sparse accent dots.
function hash(x, y) {
  let n = (x * 374761393 + y * 668265263) >>> 0;
  n = ((n ^ (n >> 13)) * 1274126177) >>> 0;
  return ((n ^ (n >> 16)) % 10000) / 10000;
}

function build(themeName) {
  const t = THEMES[themeName];
  // key: color|opacity|diameter -> path of round-cap strokes (one per dot).
  // A zero-length stroke with round caps renders as a perfect dot and is
  // far more compact than a circle element per dot.
  const layers = new Map();
  let row = 0;
  for (let y = STEP / 2; y < H; y += STEP, row++) {
    for (let x = STEP / 2 + (row % 2 ? STEP / 2 : 0); x < W; x += STEP) {
      const u = x / W, v = y / H;
      const i = intensity(u, v);
      if (i < 0.04) continue;
      const diameter = Math.round((0.7 + 4.9 * Math.pow(i, 1.12)) * 2) / 2;
      const opacity = Math.round(t.opacity(i) * 20) / 20;
      let color;
      const h = hash(Math.round(x), Math.round(y));
      if (i > 0.34 && h < 0.012) color = t.accents[0];
      else if (i > 0.42 && h < 0.020) color = t.accents[1];
      else if (i > 0.55 && h < 0.028) color = t.accents[2];
      else {
        const mix = clamp01(u * 0.55 + (1 - v) * 0.45 + i * 0.18 - 0.09);
        color = t.ramp[Math.min(t.ramp.length - 1, Math.floor(mix * t.ramp.length))];
      }
      const key = `${color}|${opacity.toFixed(2)}|${diameter.toFixed(1)}`;
      if (!layers.has(key)) layers.set(key, []);
      layers.get(key).push(`M${Math.round(x)} ${Math.round(y)}h.01`);
    }
  }
  const paths = [];
  for (const [key, dots] of layers) {
    const [color, opacity, diameter] = key.split('|');
    paths.push(`<path stroke="${color}" stroke-opacity="${opacity}" stroke-width="${diameter}" stroke-linecap="round" fill="none" d="${dots.join('')}"/>`);
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Zibit halftone bit waves background">${paths.join('')}</svg>\n`;
}

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
for (const theme of ['dark', 'light']) {
  const file = join(root, 'assets', 'img', `bg-halftone-waves-${theme}.svg`);
  const svg = build(theme);
  writeFileSync(file, svg);
  console.log(file, `${(svg.length / 1024).toFixed(1)} KiB`);
}
