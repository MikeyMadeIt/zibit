// Original pixel scene for the Zibit loading screen — distinct from the
// site halftone background. Deterministic; outputs dark + light SVG.
// Scene: aurora ribbons, pixel moon/sun, stepped clouds, bit-stars,
// two-layer skyline horizon with lit windows. Centre stays calm.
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
    const c = t.stars[Math.floor(rnd() * t.stars.length)];
    if (rnd() < 0.16) {
      const g = glyph[rnd() < 0.5 ? "0" : "1"];
      g.forEach((row, gy) => row.split("").forEach((ch, gx) => { if (ch === "1") rect(x + gx * 4, y + gy * 4, 4, 4, c, 0.55); }));
    } else rect(x, y, rnd() < 0.25 ? 8 : 4, rnd() < 0.25 ? 8 : 4, c, 0.35 + rnd() * 0.5);
  }
  // pixel moon / sun (disc of squares) + halo dither
  const cx = 760, cy = 140, rad = 62;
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
  const paths = {};
  for (const [x, y, w, h, c, o] of R) (paths[c + "|" + o] ??= []).push(`M${x} ${y}h${w}v${h}h${-w}z`);
  const body = Object.entries(paths).map(([k, d]) => {
    const [c, o] = k.split("|");
    return `<path fill="${c}" fill-opacity="${o}" d="${d.join("")}"/>`;
  }).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${t.sky[0]}"/><stop offset=".55" stop-color="${t.sky[1]}"/><stop offset="1" stop-color="${t.sky[2]}"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#sky)"/>${body}</svg>`;
}
const dark = { sky: ["#100d2e", "#1a1448", "#241b5c"], aurora: ["#2ee6d6", "#2f86b8", "#ff6b81"],
  stars: ["#fff6e5", "#2ee6d6", "#ffd166", "#a39ad0"], moon: "#fff3cf", moonShade: "#e8d9a8",
  cloud: "#322a6e", hill: "#211a58", towerFar: "#1c1650", towerNear: "#130f38",
  windows: ["#ffd166", "#2ee6d6", "#fff6e5"], glow: "#2ee6d6" };
const light = { sky: ["#fdf6e3", "#f6ecd8", "#f3dfba"], aurora: ["#0b8f7d", "#2f86b8", "#ff8fa0"],
  stars: ["#0b8f7d", "#2f86b8", "#d99a16", "#8a7fc0"], moon: "#ffd166", moonShade: "#f0b93e",
  cloud: "#fffaf0", hill: "#e6d3ac", towerFar: "#d9c69c", towerNear: "#c3ab7d",
  windows: ["#fffaf0", "#0b8f7d", "#b35c1e"], glow: "#0b8f7d" };
writeFileSync(new URL("../assets/img/bg-boot-scene-dark.svg", import.meta.url), scene(dark));
writeFileSync(new URL("../assets/img/bg-boot-scene-light.svg", import.meta.url), scene(light));
console.log("boot scene written");
