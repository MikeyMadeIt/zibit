// Original pixel scene for the Zibit loading screen. Deterministic;
// outputs dark + light SVG. Scene: aurora ribbons, pixel moon/sun,
// stepped clouds, bit-stars, two-layer skyline horizon with lit windows.
// v58: moon moved right/up + centre star-free zone for wordmark readability.
// v57: a faint halftone dot-wave layer (same ramp + wave language as the
// site background, tools/generate-background.mjs) sits under the scene
// so loading blends into the system — konti lang, scene stays the star.
// Crests are portrait-safe (mobile cover-crop shows the centre band).
import { writeFileSync } from "node:fs";
let seed = 42;
const rnd = () => (seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff;
const W = 1200, H = 800, P = 8; // pixel unit
function scene(t) {
  seed = 42;
  const R = []; // [x,y,w,h,color,opacity]
  const rect = (x, y, w, h, c, o = 1) => R.push([x, y, w, h, c, o]);
  // aurora ribbons: stepped sine bands, dither-faded bottom edge
  t.aurora.forEach((c, band) => {
    for (let x = 0; x < W; x += P) {
      const y = 40 + band * 46 + Math.sin(x / 260 + band * 1.7) * 34 + Math.sin(x / 97 + band) * 10;
      const thick = 26 - band * 5;
      for (let dy = 0; dy < thick; dy += P) {
        const fade = 1 - dy / thick;
        if (rnd() < fade * 0.92) rect(x, Math.round(y / P) * P + dy, P, P, c, +(0.16 + 0.40 * fade).toFixed(2));
      }
    }
  });
  // bit-stars: tiny squares + sparse 0/1 glyphs
  const glyph = { "0": ["01110","10001","10001","10001","01110"], "1": ["00100","01100","00100","00100","01110"] };
  for (let i = 0; i < 130; i++) {
    const x = Math.floor(rnd() * W / P) * P, y = Math.floor(rnd() * 430 / P) * P;
    // keep the centre clear: no star/0/1 glyph behind Zibi + wordmark
    if (x > 420 && x < 780 && y > 250) continue;
    const c = t.stars[Math.floor(rnd() * t.stars.length)];
    if (rnd() < 0.16) {
      const g = glyph[rnd() < 0.5 ? "0" : "1"];
      g.forEach((row, gy) => row.split("").forEach((ch, gx) => { if (ch === "1") rect(x + gx * 4, y + gy * 4, 4, 4, c, 0.55); }));
    } else rect(x, y, rnd() < 0.25 ? 8 : 4, rnd() < 0.25 ? 8 : 4, c, 0.35 + rnd() * 0.5);
  }
  // pixel moon / sun (disc of squares) + halo dither
  const cx = 900, cy = 118, rad = 58; // moved right/up: never behind the wordmark
  for (let y = cy - rad - 32; y < cy + rad + 32; y += P) for (let x = cx - rad - 32; x < cx + rad + 32; x += P) {
    const d = Math.hypot(x + 4 - cx, y + 4 - cy);
    if (d < rad) rect(x, y, P, P, (x * 7 + y * 13) % 89 < 12 ? t.moonShade : t.moon, 0.95);
    else if (d < rad + 30 && rnd() < (1 - (d - rad) / 30) * 0.5) rect(x, y, P, P, t.moon, 0.28);
  }
  // stepped clouds
  const cloud = (x0, y0, s, c, o) => {
    [[2,1,7],[0,2,11],[1,3,9]].forEach(([ox, oy, w]) => rect(x0 + ox * P * s, y0 + oy * P * s, w * P * s, P * s, c, o));
  };
  cloud(90, 170, 1.4, t.cloud, 0.8); cloud(430, 96, 1, t.cloud, 0.55);
  cloud(1010, 300, 1.2, t.cloud, 0.6); cloud(180, 330, 0.9, t.cloud, 0.45);
  cloud(700, 250, 0.8, t.cloud, 0.4);
  // distant data-hills (stepped)
  for (let x = 0; x < W; x += P) {
    const top = 600 + Math.sin(x / 210) * 26 + Math.sin(x / 71) * 8;
    rect(x, Math.round(top / P) * P, P, H - top, t.hill, 0.85);
  }
  // skyline: two layers of towers with lit windows
  const skyline = (base, minH, maxH, c, winO) => {
    let x = -10;
    while (x < W) {
      const w = (5 + Math.floor(rnd() * 7)) * P, h = minH + rnd() * (maxH - minH);
      const top = Math.round((base - h) / P) * P;
      rect(x, top, w, H - top, c, 1);
      if (rnd() < 0.5) rect(x + w / 2 - 4, top - 16, 8, 16, c, 1); // antenna
      for (let wy = top + 16; wy < H - 26; wy += 20) for (let wx = x + 8; wx < x + w - 10; wx += 18)
        if (rnd() < 0.42) rect(wx, wy, 7, 9, t.windows[Math.floor(rnd() * t.windows.length)], winO);
      x += w + P;
    }
  };
  skyline(800, 90, 210, t.towerFar, 0.55);
  skyline(800, 40, 130, t.towerNear, 0.95);
  // horizon glow line
  for (let x = 0; x < W; x += P) if (rnd() < 0.8) rect(x, 792, P, 8, t.glow, 0.5);
  // halftone dot waves (system background language, baked under scene).
  // Same blob/band field family as generate-background.mjs, crests pulled
  // into the portrait-safe centre band + desktop corners, calm centre
  // where Zibi/logo/register sit. Hash-based: scene rnd sequence intact.
  const clamp01 = v => Math.max(0, Math.min(1, v));
  const smooth = v => { v = clamp01(v); return v * v * (3 - 2 * v); };
  const blob = (u, v, cu, cv, ru, rv) =>
    Math.pow(smooth(1 - Math.hypot((u - cu) / ru, (v - cv) / rv)), 1.25);
  const hash = (x, y) => {
    let n = (x * 374761393 + y * 668265263) >>> 0;
    n = ((n ^ (n >> 13)) * 1274126177) >>> 0;
    return ((n ^ (n >> 16)) % 10000) / 10000;
  };
  const halftone = () => {
    const STEP = 10, layers = new Map();
    let row = 0;
    for (let y = STEP / 2; y < H; y += STEP, row++) {
      for (let x = STEP / 2 + (row % 2 ? STEP / 2 : 0); x < W; x += STEP) {
        const u = x / W, v = y / H;
        let i = Math.max(
          blob(u, v, 1.00, 0.00, 0.55, 0.52),
          0.95 * blob(u, v, 0.66, -0.04, 0.42, 0.40),
          0.90 * blob(u, v, 0.00, 1.00, 0.48, 0.44),
          0.82 * blob(u, v, 0.36, 1.05, 0.44, 0.40),
          0.44 * blob(u, v, -0.04, 0.32, 0.34, 0.44),
          0.40 * blob(u, v, 1.04, 0.66, 0.32, 0.46),
        );
        const band = Math.pow(0.5 + 0.5 * Math.sin((u * 1.18 + v * 0.88) * Math.PI * 2 * 1.35 - 1.15), 5);
        i += band * 0.34 * smooth(i * 2.2);
        const centre = Math.hypot((u - 0.50) / 0.34, (v - 0.46) / 0.40);
        i *= 0.55 + 0.45 * smooth(centre);
        i = clamp01(i);
        if (i < 0.05) continue;
        const diameter = Math.round((0.7 + 4.3 * Math.pow(i, 1.12)) * 2) / 2;
        const opacity = Math.round(t.halftone.opacity(i) * 20) / 20;
        let color;
        const h = hash(Math.round(x), Math.round(y));
        if (i > 0.34 && h < 0.012) color = t.halftone.accents[0];
        else if (i > 0.42 && h < 0.020) color = t.halftone.accents[1];
        else if (i > 0.55 && h < 0.028) color = t.halftone.accents[2];
        else {
          const mix = clamp01(u * 0.55 + (1 - v) * 0.45 + i * 0.18 - 0.09);
          color = t.halftone.ramp[Math.min(t.halftone.ramp.length - 1, Math.floor(mix * t.halftone.ramp.length))];
        }
        const key = `${color}|${opacity.toFixed(2)}|${diameter.toFixed(1)}`;
        if (!layers.has(key)) layers.set(key, []);
        layers.get(key).push(`M${Math.round(x)} ${Math.round(y)}h.01`);
      }
    }
    return [...layers].map(([key, dots]) => {
      const [color, opacity, diameter] = key.split("|");
      return `<path stroke="${color}" stroke-opacity="${opacity}" stroke-width="${diameter}" stroke-linecap="round" fill="none" d="${dots.join("")}"/>`;
    }).join("");
  };
  const paths = {};
  for (const [x, y, w, h, c, o] of R) (paths[c + "|" + o] ??= []).push(`M${x} ${y}h${w}v${h}h${-w}z`);
  const body = Object.entries(paths).map(([k, d]) => {
    const [c, o] = k.split("|");
    return `<path fill="${c}" fill-opacity="${o}" d="${d.join("")}"/>`;
  }).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${t.sky[0]}"/><stop offset=".55" stop-color="${t.sky[1]}"/><stop offset="1" stop-color="${t.sky[2]}"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#sky)"/>${halftone()}${body}</svg>`;
}
const dark = { sky: ["#100d2e", "#1a1448", "#241b5c"], aurora: ["#2ee6d6", "#2f86b8", "#ff6b81"],
  stars: ["#fff6e5", "#2ee6d6", "#ffd166", "#a39ad0"], moon: "#fff3cf", moonShade: "#e8d9a8",
  cloud: "#322a6e", hill: "#211a58", towerFar: "#1c1650", towerNear: "#130f38",
  windows: ["#ffd166", "#2ee6d6", "#fff6e5"], glow: "#2ee6d6",
  halftone: { ramp: ["#2b4f8f", "#2f6aa8", "#2f86b8", "#2ba3b8", "#2bc4b4", "#2ee6d6"],
    accents: ["#ff6b81", "#ffd166", "#fff6e5"], opacity: i => 0.07 + 0.28 * i } };
const light = { sky: ["#fdf6e3", "#f6ecd8", "#f3dfba"], aurora: ["#0b8f7d", "#2f86b8", "#ff8fa0"],
  stars: ["#0b8f7d", "#2f86b8", "#d99a16", "#8a7fc0"], moon: "#ffd166", moonShade: "#f0b93e",
  cloud: "#fffaf0", hill: "#e6d3ac", towerFar: "#d9c69c", towerNear: "#c3ab7d",
  windows: ["#fffaf0", "#0b8f7d", "#b35c1e"], glow: "#0b8f7d",
  halftone: { ramp: ["#7fa8d8", "#5b8cc9", "#3f74ba", "#2b6aa8", "#177a8f", "#0b8f7d"],
    accents: ["#d63d57", "#9a6400", "#2563c9"], opacity: i => 0.05 + 0.22 * i } };
writeFileSync(new URL("../assets/img/bg-boot-scene-dark.svg", import.meta.url), scene(dark));
writeFileSync(new URL("../assets/img/bg-boot-scene-light.svg", import.meta.url), scene(light));
console.log("boot scene written");
