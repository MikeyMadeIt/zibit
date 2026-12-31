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
    moon: '#ffd166', moonOpacity: 0.34,
    cloud: '#2e2766', cloudOpacity: 0.46,
    back: '#2a2270', backOpacity: 0.72,
    front: '#171238', frontOpacity: 0.96,
    window: ['#ffd166', '#2ee6d6', '#ff6b81'],
    trace: ['#2ee6d6', '#ff6b81'],
    fadeScale: 1,
  },
  light: {
    aurora: ['#0b8f7d', '#2563c9', '#177a3d', '#d63d57'],
    star: ['#9a6400', '#0b8f7d', '#d63d57', '#2563c9'],
    moon: '#e8a13a', moonOpacity: 0.30,
    cloud: '#fffaf0', cloudOpacity: 0.85,
    back: '#e3c98f', backOpacity: 0.82,
    front: '#c9a95e', frontOpacity: 0.88,
    window: ['#9a6400', '#0b8f7d', '#d63d57'],
    trace: ['#0b8f7d', '#d63d57'],
    fadeScale: 0.86,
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
    { x: -40, y: -30, color: t.aurora[0], reach: 520, peak: 0.27 },
    { x: W + 40, y: -30, color: t.aurora[3], reach: 480, peak: 0.22 },
    { x: -60, y: H + 40, color: t.aurora[2], reach: 450, peak: 0.21 },
    { x: W + 60, y: H + 40, color: '#ffd166', reach: 440, peak: 0.18 },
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
            0.15 * intensity * t.fadeScale);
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
      for (let gy = Math.max(0, Math.floor(top / CELL)); gy < (top + 72) / CELL; gy++) {
        const depth = (gy * CELL - top) / 72;
        const intensity = (1 - depth) * (0.55 + 0.45 * Math.sin(x / 340 + band));
        if (intensity > 0.16 && bayer(gx, gy + band) < (intensity - 0.16) * 1.1 * cluster(gx + band * 7, gy)) {
          cell(gx, gy, t.aurora[(band + (x > W * 0.72 ? 3 : 0)) % t.aurora.length],
            0.21 * intensity * t.fadeScale);
        }
      }
    }
  }

  // 3) Bit-stars: plus sparkles, tiny 1s and 0s scattered in the upper sky.
  for (let i = 0; i < 104; i++) {
    const gx = Math.floor(rand() * (W / CELL));
    const gy = Math.floor(Math.pow(rand(), 1.6) * 62);
    const color = t.star[Math.floor(rand() * t.star.length)];
    const op = (0.12 + rand() * 0.19) * t.fadeScale;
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
  const mx = 1048, my = 112, mr = 58;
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
  cloud(688, 122, 0.92); cloud(1256, 196, 0.66);

  // 5b) Midground data-hills: two stepped pixel ridges across the lower
  //     third, dither-fading upward. Visible in the gaps between cards and
  //     inside the portrait crop, calm enough behind text.
  const ridge = (baseY, amp, color, opacity, phase) => {
    for (let x = 0; x < W; x += 16) {
      const top = Math.round((baseY
        + Math.sin(x / 210 + phase) * amp
        + Math.sin(x / 83 + phase * 2) * amp * 0.34) / CELL) * CELL;
      add(x, top, 16, H - top, color, opacity);
      add(x, top, 16, CELL, t.aurora[0], opacity * 0.55); // lit crest
      for (let gy = Math.floor((top - 56) / CELL); gy < top / CELL; gy++) {
        const lift = (top - gy * CELL) / 56;
        for (let gx = x / CELL; gx < (x + 16) / CELL; gx++) {
          if (bayer(gx + 1, gy) < (1 - lift) * 0.36 * cluster(gx, gy + 4)) {
            cell(gx, gy, color, opacity * (1 - lift) * 0.85);
          }
        }
      }
    }
  };
  ridge(742, 58, themeName === 'dark' ? '#1d2a63' : '#dcc491', themeName === 'dark' ? 0.42 : 0.40, 0.7);
  ridge(822, 44, themeName === 'dark' ? '#14204e' : '#cdb276', themeName === 'dark' ? 0.50 : 0.44, 2.4);

  // 5c) Floating bit-islands: little pixel platforms with a tower + lit
  //     window, placed inside the portrait-safe centre band.
  const island = (cx, cy, scale, color) => {
    const w = Math.round(120 * scale / CELL) * CELL;
    add(cx - w / 2, cy, w, CELL, color, 0.50);
    add(cx - w / 2 + 16, cy + CELL, w - 32, CELL, color, 0.38);
    add(cx - 24, cy + CELL * 2, 48, CELL, color, 0.26);
    add(cx - 8, cy + CELL * 3, 16, CELL, color, 0.16);
    // tower + antenna bit
    add(cx - 16, cy - 40, 32, 40, color, 0.55);
    add(cx - 4, cy - 64, CELL, 24, color, 0.55);
    add(cx - 4, cy - 72, CELL, CELL, t.window[0], 0.65);
    add(cx - 8, cy - 28, CELL, CELL, t.window[1], 0.6);
    add(cx + 24, cy - 16, 16, 16, color, 0.45);
    add(cx + 28, cy - 12, CELL, CELL, t.window[2], 0.55);
  };
  island(588, 452, 0.9, themeName === 'dark' ? '#241d5e' : '#d9bd7f');
  island(1036, 392, 0.72, themeName === 'dark' ? '#1d2a63' : '#e0c88f');
  island(812, 566, 0.58, themeName === 'dark' ? '#241d5e' : '#d9bd7f');

  // 5d) Falling-bit rain: short vertical pixel trails fading downward,
  //     denser near the safe-band edges so the centre stays calm.
  for (let i = 0; i < 46; i++) {
    const edgeBias = Math.pow(rand(), 0.6);
    const gx = Math.floor((rand() < 0.5 ? 56 + edgeBias * 26 : 118 + edgeBias * 26));
    const gy = Math.floor(24 + rand() * 74);
    const len = 3 + Math.floor(rand() * 6);
    const color = t.aurora[Math.floor(rand() * t.aurora.length)];
    for (let s = 0; s < len; s++) {
      cell(gx, gy + s, color, (0.20 * (1 - s / len) + 0.03) * t.fadeScale);
    }
  }

  // 5e) Shooting pixel streaks in the upper sky.
  for (const [sx, sy, color] of [[612, 196, t.star[0]], [884, 116, t.star[1]], [1180, 252, t.star[3]]]) {
    for (let s = 0; s < 9; s++) {
      add(sx + s * 12, sy + s * 6, CELL, CELL, color, (0.34 * (1 - s / 10)) * t.fadeScale);
    }
    add(sx - 8, sy - 4, 16, 16, color, 0.5 * t.fadeScale);
  }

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
              (0.30 + r() * 0.36) * t.fadeScale + 0.06);
          }
        }
      }
    }
  };
  skyline(32, 118, 286, t.back, t.backOpacity, themeName === 'dark' ? 41 : 42, 0.22);
  skyline(24, 62, 178, t.front, t.frontOpacity, themeName === 'dark' ? 97 : 98, 0.19);

  // Horizon glow: broken teal/amber pixel line where sky meets skyline.
  for (let x = 0; x < W; x += 32) {
    if (rand() < 0.72) {
      add(x, H - 188 + Math.round(Math.sin(x / 190) * 18 / CELL) * CELL, 24, 4,
        rand() < 0.7 ? t.aurora[0] : '#ffd166', 0.16 * t.fadeScale);
    }
  }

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
