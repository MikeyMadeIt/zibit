// Zibit "bit horizon" background generator.
//
// Original artwork generated for Zibit. The fade uses a classic 4x4 Bayer
// ordered-dither threshold (the same public-domain technique used by MIT
// dither tools such as Nightgrain and Pixel Dither); no code or art from
// those projects is copied. Run: node tools/generate-background.mjs
import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const W = 1600, H = 1000, CELL = 8;
const BAYER = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
].map(row => row.map(v => (v + 0.5) / 16));

// Deterministic RNG so the shipped art is reproducible.
function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

const THEMES = {
  dark: {
    aurora: ['#2ee6d6', '#5ea2ff', '#57e389', '#ff6b81'],
    star: ['#ffd166', '#2ee6d6', '#fff6e5', '#ff6b81'],
    moon: '#ffd166', moonOpacity: 0.20,
    cloud: '#262152', cloudOpacity: 0.34,
    back: '#211b52', backOpacity: 0.62,
    front: '#0d0b26', frontOpacity: 0.92,
    window: ['#ffd166', '#2ee6d6', '#ff6b81'],
    trace: ['#2ee6d6', '#ff6b81'],
    fadeScale: 1,
  },
  light: {
    aurora: ['#0b8f7d', '#2563c9', '#177a3d', '#d63d57'],
    star: ['#9a6400', '#0b8f7d', '#d63d57', '#2563c9'],
    moon: '#e8a13a', moonOpacity: 0.22,
    cloud: '#fffaf0', cloudOpacity: 0.75,
    back: '#e9d6ab', backOpacity: 0.78,
    front: '#d3b878', frontOpacity: 0.85,
    window: ['#9a6400', '#0b8f7d', '#d63d57'],
    trace: ['#0b8f7d', '#d63d57'],
    fadeScale: 0.72,
  },
};

function build(themeName) {
  const t = THEMES[themeName];
  const rand = rng(themeName === 'dark' ? 0x2b17 : 0x2b18);
  // key: color|opacity -> list of [x,y,w,h]; merged into one path per key.
  const layers = new Map();
  const add = (x, y, w, h, color, opacity) => {
    if (x + w <= 0 || y + h <= 0 || x >= W || y >= H || opacity <= 0.025) return;
    const key = `${color}|${(Math.round(opacity * 50) / 50).toFixed(2)}`;
    if (!layers.has(key)) layers.set(key, []);
    layers.get(key).push([x, y, w, h]);
  };
  const cell = (gx, gy, color, opacity, size = CELL) =>
    add(gx * CELL, gy * CELL, size, size, color, opacity);
  const bayer = (gx, gy) => BAYER[((gy % 4) + 4) % 4][((gx % 4) + 4) % 4];
  // Cluster noise (4x4-cell blocks) so fades dissolve in pixel clumps,
  // not a regular dot grid.
  const cluster = (gx, gy) => {
    let n = ((gx >> 2) * 374761393 + (gy >> 2) * 668265263) >>> 0;
    n = ((n ^ (n >> 13)) * 1274126177) >>> 0;
    return 0.45 + ((n ^ (n >> 16)) % 1000) / 1000 * 0.85;
  };

  // 1) Corner pixel-fade fields: dense at the corners, dissolving toward a
  //    calm centre (Bayer threshold against radial intensity).
  const corners = [
    { x: -40, y: -30, color: t.aurora[0], reach: 470, peak: 0.20 },
    { x: W + 40, y: -30, color: t.aurora[3], reach: 430, peak: 0.16 },
    { x: -60, y: H + 40, color: t.aurora[2], reach: 400, peak: 0.15 },
    { x: W + 60, y: H + 40, color: '#ffd166', reach: 390, peak: 0.13 },
  ];
  for (let gy = 0; gy < H / CELL; gy++) {
    for (let gx = 0; gx < W / CELL; gx++) {
      const x = gx * CELL + 4, y = gy * CELL + 4;
      for (const c of corners) {
        const d = Math.hypot(x - c.x, y - c.y);
        const intensity = Math.exp(-d / c.reach);
        if (intensity > 0.20 && bayer(gx, gy) < (intensity - 0.20) * 1.25 * cluster(gx, gy)) {
          cell(gx, gy, c.color, c.peak * intensity * t.fadeScale);
        }
      }
      // Side-edge fade columns so wide screens get a frame, centre stays calm.
      const edge = Math.min(x, W - x);
      if (edge < 150 && y > 180 && y < H - 240) {
        const intensity = 1 - edge / 150;
        if (bayer(gx + 2, gy) < intensity * 0.30 * cluster(gx, gy + 9)) {
          cell(gx, gy, x < W / 2 ? t.aurora[1] : t.aurora[3],
            0.10 * intensity * t.fadeScale);
        }
      }
    }
  }

  // 2) Pixel aurora ribbons along the top, stepped sine bands that dither out.
  for (let gx = 0; gx < W / CELL; gx++) {
    const x = gx * CELL;
    const wave = Math.sin(x / 230) * 34 + Math.sin(x / 97 + 1.7) * 14;
    for (let band = 0; band < 3; band++) {
      const top = 26 + band * 30 + wave * (1 - band * 0.22);
      for (let gy = Math.max(0, Math.floor(top / CELL)); gy < (top + 54) / CELL; gy++) {
        const depth = (gy * CELL - top) / 54;
        const intensity = (1 - depth) * (0.55 + 0.45 * Math.sin(x / 340 + band));
        if (intensity > 0.16 && bayer(gx, gy + band) < (intensity - 0.16) * 1.1 * cluster(gx + band * 7, gy)) {
          cell(gx, gy, t.aurora[(band + (x > W * 0.72 ? 3 : 0)) % t.aurora.length],
            0.13 * intensity * t.fadeScale);
        }
      }
    }
  }

  // 3) Bit-stars: plus sparkles, tiny 1s and 0s scattered in the upper sky.
  for (let i = 0; i < 72; i++) {
    const gx = Math.floor(rand() * (W / CELL));
    const gy = Math.floor(Math.pow(rand(), 1.6) * 62);
    const color = t.star[Math.floor(rand() * t.star.length)];
    const op = (0.07 + rand() * 0.14) * t.fadeScale;
    const kind = rand();
    if (kind < 0.42) { // plus sparkle
      cell(gx, gy, color, op); cell(gx - 1, gy, color, op * 0.55);
      cell(gx + 1, gy, color, op * 0.55); cell(gx, gy - 1, color, op * 0.55);
      cell(gx, gy + 1, color, op * 0.55);
    } else if (kind < 0.72) { // a "1"
      cell(gx, gy - 1, color, op); cell(gx, gy, color, op); cell(gx, gy + 1, color, op);
      cell(gx - 1, gy - 1, color, op * 0.6);
    } else if (kind < 0.9) { // a "0" ring
      for (const [dx, dy] of [[-1,-1],[0,-1],[1,-1],[-1,0],[1,0],[-1,1],[0,1],[1,1]]) {
        cell(gx + dx, gy + dy, color, op * 0.8);
      }
    } else {
      cell(gx, gy, color, op);
    }
  }

  // 4) Pixel moon (dark) / sun (light), top-right, stepped disc.
  const mx = 1376, my = 168, mr = 56;
  for (let y = my - mr; y < my + mr; y += CELL) {
    for (let x = mx - mr; x < mx + mr; x += CELL) {
      const d = Math.hypot(x + 4 - mx, y + 4 - my);
      const cut = Math.hypot(x + 4 - (mx + 30), y + 4 - (my - 16));
      const inside = themeName === 'dark' ? (d < mr && cut > mr * 0.86) : d < mr;
      if (inside) add(x, y, CELL, CELL, t.moon, t.moonOpacity);
    }
  }
  if (themeName === 'light') { // short pixel rays
    for (const [dx, dy] of [[0,-1],[0,1],[-1,0],[1,0],[-1,-1],[1,-1],[-1,1],[1,1]]) {
      for (let s = 1; s <= 2; s++) {
        add(mx + dx * (mr + s * 14) - 4, my + dy * (mr + s * 14) - 4, CELL, CELL,
          t.moon, t.moonOpacity * (s === 1 ? 0.8 : 0.4));
      }
    }
  }

  // 5) Stepped pixel clouds / nebula puffs near the top corners.
  const cloud = (cx, cy, scale) => {
    const puffs = [[0,0,150,34],[-90,10,110,26],[90,8,120,28],[-40,-16,110,26],[46,-14,96,24]];
    for (const [ox, oy, w, h] of puffs) {
      const x0 = Math.round((cx + ox * scale) / CELL) * CELL;
      const y0 = Math.round((cy + oy * scale) / CELL) * CELL;
      const ww = Math.round(w * scale / CELL) * CELL;
      const hh = Math.round(h * scale / CELL) * CELL;
      add(x0 - ww / 2, y0, ww, hh, t.cloud, t.cloudOpacity);
      add(x0 - ww / 2 + CELL, y0 - CELL, ww - CELL * 2, CELL, t.cloud, t.cloudOpacity * 0.7);
      add(x0 - ww / 2 + CELL, y0 + hh, ww - CELL * 2, CELL, t.cloud, t.cloudOpacity * 0.55);
    }
  };
  cloud(210, 128, 1); cloud(560, 84, 0.72); cloud(1120, 104, 0.82);

  // 6) Bit horizon: two stepped skyline layers dissolving upward (dither),
  //    with lit pixel windows. This is Zibi's world under the UI.
  const skyline = (colW, minH, maxH, color, opacity, seed, windowChance) => {
    const r = rng(seed);
    let h = minH + r() * (maxH - minH) * 0.5;
    for (let x = 0; x < W; x += colW) {
      h += (r() - 0.48) * 54;
      if (r() < 0.07) h = maxH * (0.82 + r() * 0.3); // occasional tower
      h = Math.max(minH, Math.min(maxH, h));
      const top = Math.round((H - h) / CELL) * CELL;
      add(x, top, colW, H - top, color, opacity);
      // antenna / rooftop bit on some towers
      if (h > maxH * 0.82 && r() < 0.28) {
        add(x + colW / 2 - 4, top - 24, CELL, 24, color, opacity);
        add(x + colW / 2 - 4, top - 32, CELL, CELL,
          t.window[Math.floor(r() * t.window.length)], 0.5 * t.fadeScale + 0.12);
      }
      // dither dissolve above the roofline
      for (let gy = Math.floor((top - 72) / CELL); gy < top / CELL; gy++) {
        const lift = (top - gy * CELL) / 72;
        for (let gx = x / CELL; gx < (x + colW) / CELL; gx++) {
          if (bayer(gx, gy) < (1 - lift) * 0.42) {
            cell(gx, gy, color, opacity * (1 - lift) * 0.8);
          }
        }
      }
      // lit windows
      for (let wy = top + 16; wy < H - 18; wy += 24) {
        for (let wx = x + 8; wx < x + colW - 8; wx += 16) {
          if (r() < windowChance) {
            add(wx, wy, CELL, CELL,
              t.window[Math.floor(r() * t.window.length)],
              (0.22 + r() * 0.3) * t.fadeScale + 0.05);
          }
        }
      }
    }
  };
  skyline(32, 86, 216, t.back, t.backOpacity, themeName === 'dark' ? 41 : 42, 0.16);
  skyline(24, 42, 132, t.front, t.frontOpacity, themeName === 'dark' ? 97 : 98, 0.13);

  // 7) Circuit traces stepping in from the bottom corners, fading out.
  const trace = (startX, dir, color, seed) => {
    const r = rng(seed);
    let x = startX, y = H - 26;
    for (let step = 0; step < 26; step++) {
      const op = 0.12 * (1 - step / 30) * t.fadeScale;
      add(Math.min(x, x + dir * 24), y, 24, 4, color, op);
      x += dir * 24;
      if (r() < 0.55) { add(x - 2, y - 20, 4, 24, color, op); y -= 20; }
      if (step % 6 === 5) add(x - 4, y - 4, CELL, CELL, color, op + 0.08);
    }
  };
  trace(0, 1, t.trace[0], 7);
  trace(W, -1, t.trace[1], 13);

  // Serialize: one path per colour/opacity, horizontal runs merged.
  const paths = [];
  for (const [key, rects] of layers) {
    const [color, opacity] = key.split('|');
    // Merge contiguous/overlapping rects on the same row into single runs.
    rects.sort((a, b) => a[1] - b[1] || a[3] - b[3] || a[0] - b[0]);
    const runs = [];
    for (const r of rects) {
      const last = runs[runs.length - 1];
      if (last && last[1] === r[1] && last[3] === r[3] && r[0] <= last[0] + last[2]) {
        last[2] = Math.max(last[0] + last[2], r[0] + r[2]) - last[0];
      } else runs.push([...r]);
    }
    let d = '';
    for (const [x, y, w, h] of runs) d += `M${x} ${y}h${w}v${h}h${-w}z`;
    paths.push(`<path fill="${color}" fill-opacity="${opacity}" d="${d}"/>`);
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMax slice" shape-rendering="crispEdges" role="img" aria-label="Zibit bit horizon pixel background">${paths.join('')}</svg>\n`;
}

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
for (const theme of ['dark', 'light']) {
  const file = join(root, 'assets', 'img', `bg-bit-horizon-${theme}.svg`);
  const svg = build(theme);
  writeFileSync(file, svg);
  console.log(file, `${(svg.length / 1024).toFixed(1)} KiB`);
}
