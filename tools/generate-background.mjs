// Zibit "halftone bit waves" background generator.
//
// Original artwork generated for Zibit from Michael's halftone reference
// direction (flowing dot-density waves), recolored to the Zibit system:
// navy/teal/blue/coral in dark, cream/blue/teal in light. No reference
// image, code, or palette was copied. Dot diameter + opacity follow a
// smooth wave field (corner blobs + diagonal flow bands), so dots grow in
// the dense crests and dissolve to pinpoints in the calm centre.
// v58: a faint echo of the loading pixel scene (aurora ribbons, bit-stars,
// stepped clouds, skyline horizon) is baked over the halftone so the
// system background feels like a continuation after the loading screen —
// konti lang, much fainter than boot, centre stays calm for reading.
// Run: node tools/generate-background.mjs
import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const W = 1680, H = 900, STEP = 8; // v55 finer dots; v58 shorter frame so aurora + skyline both fit desktop

const THEMES = {
  dark: {
    // blue -> teal across the wave, cream/coral/amber sparkle accents
    ramp: ['#2b4f8f', '#2f6aa8', '#2f86b8', '#2ba3b8', '#2bc4b4', '#2ee6d6'],
    accents: ['#ff6b81', '#ffd166', '#fff6e5'],
    opacity: i => 0.12 + 0.48 * i,
    scene: { aurora: ['#2ee6d6', '#2f86b8', '#ff6b81'], auroraO: 0.22,
      stars: ['#fff6e5', '#2ee6d6', '#ffd166'], starO: 0.36,
      moon: '#fff3cf', moonO: 0.10, cloud: '#4a3f8f', cloudO: 0.16,
      hill: '#2a2170', hillO: 0.12, towerFar: '#241b5c', towerFarO: 0.26,
      towerNear: '#1a1448', towerNearO: 0.32,
      windows: ['#ffd166', '#2ee6d6', '#fff6e5'], windowO: 0.38, glow: '#2ee6d6' },
  },
  light: {
    ramp: ['#7fa8d8', '#5b8cc9', '#3f74ba', '#2b6aa8', '#177a8f', '#0b8f7d'],
    accents: ['#d63d57', '#9a6400', '#2563c9'],
    opacity: i => 0.09 + 0.40 * i,
    scene: { aurora: ['#0b8f7d', '#2f86b8', '#ff8fa0'], auroraO: 0.16,
      stars: ['#0b8f7d', '#2f86b8', '#d99a16'], starO: 0.28,
      moon: '#f0b93e', moonO: 0.12, cloud: '#b9cdea', cloudO: 0.20,
      hill: '#d9c69c', hillO: 0.16, towerFar: '#cbb98f', towerFarO: 0.28,
      towerNear: '#b49b6d', towerNearO: 0.32,
      windows: ['#fffaf0', '#0b8f7d', '#b35c1e'], windowO: 0.34, glow: '#0b8f7d' },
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

// Faint loading-scene echo: same aurora/star/cloud/skyline language as
// tools/generate-boot-scene.mjs, at a fraction of the opacity. Full-width
// ribbons + skyline survive the portrait centre crop; deterministic.
function sceneEcho(t) {
  let seed = 42;
  const rnd = () => (seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff;
  const P = 8, R = [];
  const rect = (x, y, w, h, c, o) => R.push([Math.round(x), Math.round(y), w, h, c, +o.toFixed(2)]);
  const sc = t.scene;
  // aurora ribbons across the top, dither-faded lower edge
  sc.aurora.forEach((c, band) => {
    for (let x = 0; x < W; x += P) {
      const y = 18 + band * 42 + Math.sin(x / 330 + band * 1.7) * 30 + Math.sin(x / 121 + band) * 9;
      const thick = 24 - band * 5;
      for (let dy = 0; dy < thick; dy += P) {
        const fade = 1 - dy / thick;
        if (rnd() < fade * 0.9) rect(x, Math.round(y / P) * P + dy, P, P, c, sc.auroraO * (0.35 + 0.65 * fade));
      }
    }
  });
  // bit-stars: tiny squares + sparse 0/1 glyphs, upper half only
  const glyph = { '0': ['01110','10001','10001','10001','01110'], '1': ['00100','01100','00100','00100','01110'] };
  for (let i = 0; i < 110; i++) {
    const x = Math.floor(rnd() * W / P) * P, y = Math.floor(rnd() * 400 / P) * P;
    const c = sc.stars[Math.floor(rnd() * sc.stars.length)];
    if (rnd() < 0.14) {
      const g = glyph[rnd() < 0.5 ? '0' : '1'];
      g.forEach((row, gy) => row.split('').forEach((ch, gx) => { if (ch === '1') rect(x + gx * 4, y + gy * 4, 4, 4, c, sc.starO * 0.8); }));
    } else rect(x, y, rnd() < 0.22 ? 8 : 4, rnd() < 0.22 ? 8 : 4, c, sc.starO * (0.45 + rnd() * 0.55));
  }
  // ghost moon/sun, upper right (desktop accent; portrait crop clips it)
  const cx = 1160, cy = 118, rad = 52;
  for (let y = cy - rad - 24; y < cy + rad + 24; y += P) for (let x = cx - rad - 24; x < cx + rad + 24; x += P) {
    const d = Math.hypot(x + 4 - cx, y + 4 - cy);
    if (d < rad) rect(x, y, P, P, sc.moon, sc.moonO);
    else if (d < rad + 24 && rnd() < (1 - (d - rad) / 24) * 0.45) rect(x, y, P, P, sc.moon, sc.moonO * 0.5);
  }
  // stepped clouds, very faint
  const cloud = (x0, y0, s) => [[2,1,7],[0,2,11],[1,3,9]].forEach(([ox, oy, w]) =>
    rect(x0 + ox * P * s, y0 + oy * P * s, w * P * s, P * s, sc.cloud, sc.cloudO));
  cloud(180, 150, 1.3); cloud(620, 84, 1); cloud(1320, 250, 1.15); cloud(760, 300, 0.85);
  // distant data-hills + two skyline layers along the bottom edge
  for (let x = 0; x < W; x += P) {
    const top = H - 118 + Math.sin(x / 260) * 22 + Math.sin(x / 89) * 7;
    rect(x, Math.round(top / P) * P, P, H - top, sc.hill, sc.hillO);
  }
  const skyline = (minH, maxH, c, o) => {
    let x = -10;
    while (x < W) {
      const w = (5 + Math.floor(rnd() * 7)) * P, h = minH + rnd() * (maxH - minH);
      const top = Math.round((H - h) / P) * P;
      rect(x, top, w, H - top, c, o);
      if (rnd() < 0.5) rect(x + w / 2 - 4, top - 14, 8, 14, c, o);
      for (let wy = top + 14; wy < H - 22; wy += 20) for (let wx = x + 8; wx < x + w - 10; wx += 18)
        if (rnd() < 0.36) rect(wx, wy, 7, 9, sc.windows[Math.floor(rnd() * sc.windows.length)], sc.windowO);
      x += w + P;
    }
  };
  skyline(72, 168, sc.towerFar, sc.towerFarO);
  skyline(34, 104, sc.towerNear, sc.towerNearO);
  for (let x = 0; x < W; x += P) if (rnd() < 0.75) rect(x, H - 8, P, 8, sc.glow, 0.20);
  const paths = {};
  for (const [x, y, w, h, c, o] of R) (paths[c + '|' + o] ??= []).push(`M${x} ${y}h${w}v${h}h${-w}z`);
  return Object.entries(paths).map(([k, d]) => {
    const [c, o] = k.split('|');
    return `<path fill="${c}" fill-opacity="${o}" d="${d.join('')}"/>`;
  }).join('');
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
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Zibit halftone bit waves background">${paths.join('')}${sceneEcho(t)}</svg>\n`;
}

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
for (const theme of ['dark', 'light']) {
  const file = join(root, 'assets', 'img', `bg-halftone-waves-${theme}.svg`);
  const svg = build(theme);
  writeFileSync(file, svg);
  console.log(file, `${(svg.length / 1024).toFixed(1)} KiB`);
}
