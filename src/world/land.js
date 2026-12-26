/**
 * The land of Blood, as numbers: where the regions are, how the ground rises and falls, where the water runs and the roads go. No drawing here,
 * so that tests can walk it too.
 */
import { clamp, hash, lerp, smooth } from '../paint/math.js';

export const WORLD = 1600, GRID = 801, STEP = WORLD / (GRID - 1), COLORS = 800, PAINT_SIZE = 256;

/**
 * The regions: `at` their town's square, `r` how far they reach, `h` how high they lie, `hill` how rolling and `peak` how steep; the colors of
 * their grass, dry ground, road and rock; `flora` what grows there and how thick, per 100 square meters or so.
 */
export const REGIONS = [
  { id: 'commons', name: 'Readme', land: 'The Commons', at: [420, 380], r: 185, h: 7, hill: 9, peak: 0, grass: '#7f8a48', dry: '#b07a4c', road: '#cfae80', rock: '#958c88', lush: 0.9, flora: { redoak: 1.0, birch: 0.35, bush: 0.6, flowers: 0.5, rock: 0.15 }, sky: 'morning' },
  { id: 'clotted', name: 'Styptic', land: 'The Clotted Downs', at: [140, 430], r: 170, h: 7, hill: 7, peak: 0, grass: '#a8a262', dry: '#c8966e', road: '#dcc4a4', rock: '#a89a94', lush: 0.85, flora: { poplar: 0.4, bush: 0.4, bloodrose: 0.7, wheat: 1.4, pole: 0.06 }, sky: 'gold' },
  { id: 'bank', name: 'Overdraft', land: 'The Blood Bank', at: [120, 130], r: 165, h: 11, hill: 6, peak: 0, grass: '#75805a', dry: '#a8886a', road: '#d2c2a8', rock: '#a89c96', lush: 0.75, flora: { cypress: 0.6, hedge: 0.6, statue: 0.06, bush: 0.3, bloodrose: 0.2 }, sky: 'day' },
  { id: 'bleeding', name: 'Zero-Point-Oh', land: 'The Bleeding Edge', at: [490, 50], r: 175, h: 24, hill: 13, peak: 26, grass: '#8d7a58', dry: '#a85c44', road: '#c89a78', rock: '#8a4a42', lush: 0.45, flora: { scrub: 1.0, rock: 0.9, shard: 0.3, cone: 0.2, deadtree: 0.4 }, sky: 'edge' },
  { id: 'strand', name: 'Port Azure', land: 'Blueblood Strand', at: [-470, 440], r: 175, h: 4.4, hill: 4, peak: 0, grass: '#6f8f80', dry: '#c8b494', road: '#d6c8ac', rock: '#7f8a9c', lush: 0.6, flora: { willow: 0.45, reed: 1.6, bush: 0.3, rock: 0.4, crate: 0.06 }, sky: 'harbor' },
  { id: 'feud', name: 'Bloodandblood', land: 'Bad Blood', at: [-170, 330], r: 165, h: 9, hill: 11, peak: 0, grass: '#5c6f42', dry: '#8a5a40', road: '#b08c68', rock: '#7f7a74', lush: 0.85, flora: { forktree: 1.4, redoak: 1.2, fern: 1.3, stump: 0.4, log: 0.18, rock: 0.3 }, sky: 'forest' },
  { id: 'onedrop', name: 'Vial', land: 'The One-Drop Valley', at: [-470, 110], r: 160, h: 6, hill: 5, peak: 0, grass: '#7c8f80', dry: '#9a8a80', road: '#c8c4bc', rock: '#7c828c', lush: 0.6, flora: { drip: 0.35, poplar: 0.4, hedge: 0.6, rack: 0.25, pipe: 0.2, cherry: 0.4 }, sky: 'clinic' },
  { id: 'sanatorium', name: 'Good Humors', land: 'The Sanatorium', at: [-170, 60], r: 160, h: 20, hill: 10, peak: 8, grass: '#96a476', dry: '#cfbea6', road: '#e8dcc8', rock: '#c8beb0', lush: 0.85, flora: { cypress: 1.1, lavender: 1.4, hedge: 0.5, olive: 0.4, rail: 0.25, bloodrose: 0.4 }, sky: 'hush' },
  { id: 'castle', name: 'Coldharbor', land: 'Castle Exsanguine', at: [-250, -300], r: 220, h: 36, hill: 16, peak: 64, grass: '#5a6460', dry: '#5e5468', road: '#90889a', rock: '#565468', lush: 0.35, flora: { deadtree: 1.1, pine: 0.7, snowpine: 0.6, grave: 0.6, bloodrose: 0.4, rock: 0.7 }, sky: 'night' },
  { id: 'heart', name: 'The Heart', land: 'The Heart', at: [210, -380], r: 200, h: 10, hill: 8, peak: 0, grass: '#7a3038', dry: '#8f4240', road: '#c08a80', rock: '#6a3038', lush: 0.55, flora: { vein: 1.1, bloodrose: 0.5, frame: 0.05, rock: 0.4 }, sky: 'heart' },
];
export const region = Object.fromEntries(REGIONS.map((r) => [r.id, r]));
const RI = REGIONS.map((r) => ({ ...r }));

/** The roads: through which towns, and the bends between them. */
export const ROADS = [
  [[420, 380], [370, 398], [300, 385], [215, 405], [140, 430]],
  [[420, 380], [440, 310], [405, 250], [450, 180], [482, 120], [490, 50]],
  [[140, 430], [160, 350], [118, 280], [150, 205], [120, 130]],
  [[120, 130], [190, 100], [250, 70], [330, 85], [410, 50], [490, 50]],
  [[140, 430], [70, 440], [0, 400], [-80, 370], [-170, 330]],
  [[-170, 330], [-240, 360], [-320, 390], [-400, 420], [-470, 440]],
  [[-470, 440], [-500, 360], [-470, 280], [-505, 190], [-470, 110]],
  [[-470, 110], [-400, 80], [-320, 100], [-240, 60], [-170, 60]],
  [[120, 130], [60, 90], [-30, 80], [-100, 50], [-170, 60]],
  [[-170, 330], [-150, 250], [-190, 170], [-170, 60]],
  [[-170, 60], [-200, -30], [-180, -110], [-230, -190], [-250, -300]],
  [[-250, -300], [-160, -360], [-60, -420], [60, -400], [140, -420], [210, -380]],
  [[490, 50], [520, -60], [460, -170], [380, -260], [300, -330], [210, -380]],
];
/** The rivers, and how wide they run. The first has been bled dry. The second comes out of the Heart. */
export const RIVERS = [
  { id: 'vein', wide: 9, dry: true, line: [[-330, -150], [-310, -60], [-330, 30], [-320, 120], [-310, 200], [-340, 300], [-330, 370]] },
  { id: 'artery', wide: 15, line: [[230, -330], [190, -230], [240, -130], [210, -40], [250, 40], [262, 130], [270, 230], [262, 330], [280, 430], [262, 560], [270, 780]] },
  { id: 'stream', wide: 13, line: [[-150, -210], [-120, -130], [-60, -60], [-40, 20], [-20, 100], [-30, 200], [-10, 300], [-20, 400], [10, 520], [-20, 780]] },
];
/** The sea comes in at the port; ponds, here and there. */
export const PONDS = [[350, 320, 18], [545, 420, 22], [50, 200, 14], [-560, 60, 28], [-400, 180, 24], [-545, 170, 22], [-90, 440, 16], [330, -430, 22], [130, -470, 18], [280, -300, 16]];

const g2 = (x, y, s) => { const i = Math.floor(x), j = Math.floor(y), f = x - i, g = y - j, u = f * f * (3 - 2 * f), v = g * g * (3 - 2 * g); return (hash(i, j, s) * (1 - u) + hash(i + 1, j, s) * u) * (1 - v) + (hash(i, j + 1, s) * (1 - u) + hash(i + 1, j + 1, s) * u) * v; };
const fbm = (x, y, s, n = 4) => { let a = 0, k = 0.5, t = 0; for (let i = 0; i < n; i++) { a += k * g2(x, y, s + i); t += k; k *= 0.5; x = x * 2.03 + 11; y = y * 2.03 + 7; } return a / t; };
const ridge = (x, y, s) => { let a = 0, k = 0.55, t = 0; for (let i = 0; i < 3; i++) { const n = 1 - Math.abs(g2(x, y, s + i) * 2 - 1); a += k * n * n; t += k; k *= 0.48; x = x * 2.1 + 3; y = y * 2.1 + 9; } return a / t; };
const W = new Float32Array(REGIONS.length);
/** How much of each region is at (x, z): shares that add up to one, their edges wandering. */
export function shares(x, z) {
  const wx = x + (g2(x / 60, z / 60, 31) - 0.5) * 70, wz = z + (g2(x / 60, z / 60, 47) - 0.5) * 70; let sum = 0;
  for (let i = 0; i < RI.length; i++) { const R = RI[i], d = Math.hypot(wx - R.at[0], wz - R.at[1]) / R.r, w = Math.exp(-d * d * 2.6) ** 2 + 1e-9; W[i] = w; sum += w; }
  for (let i = 0; i < W.length; i++) W[i] /= sum;
  return W;
}
/** The shares on a coarse net, for those who ask about every square meter; `at(x, z)` reads between its knots. */
const NET = 201, NS = WORLD / (NET - 1);
let net = null;
function shareNet() {
  if (net) return net;
  const n = REGIONS.length, d = new Float32Array(NET * NET * n), out = new Float32Array(n);
  for (let j = 0; j < NET; j++) for (let i = 0; i < NET; i++) d.set(shares(i * NS - WORLD / 2, j * NS - WORLD / 2), (j * NET + i) * n);
  return (net = (x, z) => {
    const u = clamp((x + WORLD / 2) / NS, 0, NET - 1.001), v = clamp((z + WORLD / 2) / NS, 0, NET - 1.001), i = Math.floor(u), j = Math.floor(v), f = u - i, g = v - j, a = (j * NET + i) * n, b = a + NET * n, q = (1 - f) * (1 - g), r = f * (1 - g), s = (1 - f) * g, t = f * g;
    for (let k = 0; k < n; k++) out[k] = d[a + k] * q + d[a + n + k] * r + d[b + k] * s + d[b + n + k] * t;
    return out;
  });
}
export function regionAt(x, z) { const w = shares(x, z); let b = 0; for (let i = 1; i < w.length; i++) if (w[i] > w[b]) b = i; return REGIONS[b]; }

/** Marks how far each cell is from lines, up to `reach` meters. */
function distances(lines, reach, size) {
  const out = new Float32Array(size * size).fill(99), k = (size - 1) / WORLD;
  for (const line of lines) for (let s = 0; s < line.length - 1; s++) {
    const [a, b] = [line[s], line[s + 1]], x0 = Math.min(a[0], b[0]) - reach, x1 = Math.max(a[0], b[0]) + reach, z0 = Math.min(a[1], b[1]) - reach, z1 = Math.max(a[1], b[1]) + reach, dx = b[0] - a[0], dz = b[1] - a[1], l = dx * dx + dz * dz;
    for (let j = Math.max(0, Math.floor((z0 + WORLD / 2) * k)); j <= Math.min(size - 1, (z1 + WORLD / 2) * k); j++) for (let i = Math.max(0, Math.floor((x0 + WORLD / 2) * k)); i <= Math.min(size - 1, (x1 + WORLD / 2) * k); i++) {
      const x = i / k - WORLD / 2, z = j / k - WORLD / 2, t = clamp(((x - a[0]) * dx + (z - a[1]) * dz) / l), d = Math.hypot(x - a[0] - dx * t, z - a[1] - dz * t), o = j * size + i;
      if (d < out[o]) out[o] = d;
    }
  }
  return out;
}
/** A line through `points`, rounded (Catmull–Rom), a point every few meters. */
export function curve(points, step = 4) {
  const out = [];
  for (let i = 0; i < points.length - 1; i++) {
    const p = [points[Math.max(0, i - 1)], points[i], points[i + 1], points[Math.min(points.length - 1, i + 2)]], n = Math.max(2, Math.round(Math.hypot(p[2][0] - p[1][0], p[2][1] - p[1][1]) / step));
    for (let s = 0; s < n; s++) { const t = s / n; out.push([0, 1].map((a) => 0.5 * (2 * p[1][a] + (p[2][a] - p[0][a]) * t + (2 * p[0][a] - 5 * p[1][a] + 4 * p[2][a] - p[3][a]) * t * t + (3 * p[1][a] - p[0][a] - 3 * p[2][a] + p[3][a]) * t * t * t))); }
  }
  out.push(points[points.length - 1]);
  return out;
}

/** Everything about the land worked out: its heights, its distance to roads and rivers, its bridges. */
export function makeLand() {
  const heights = new Float32Array(GRID * GRID), roads = ROADS.map((r) => curve(r, 2)), rivers = RIVERS.map((r) => ({ ...r, line: curve(r.line) }));
  const road = distances(roads, 12, GRID), water = rivers.map((r) => distances([r.line], r.wide / 2 + 34, GRID)), of = shareNet();
  const S = [];
  for (const R of REGIONS) S.push(R);
  for (let j = 0; j < GRID; j++) for (let i = 0; i < GRID; i++) {
    const x = i * STEP - WORLD / 2, z = j * STEP - WORLD / 2, w = of(x, z), o = j * GRID + i;
    let h = 0, hill = 0, peak = 0; for (let k = 0; k < S.length; k++) { h += w[k] * S[k].h; hill += w[k] * S[k].hill; peak += w[k] * S[k].peak; }
    const n = fbm(x / 95, z / 95, 3, 4) - 0.5;
    h += n * 2 * hill; if (peak > 1) h += peak * ridge(x / 185, z / 185, 21) * smooth(peak / 40) ;
    for (const R of S) { const d = Math.hypot(x - R.at[0], z - R.at[1]); if (d < 96) h = lerp(R.h + (fbm(x / 40, z / 40, 5, 2) - 0.5) * 0.5 * smooth(d / 30), h, smooth((d - 44) / 52)); }
    // The shore: an island, its edge uneven, and the harbor bitten out of it.
    const edge = Math.hypot(x * 0.98, z * 0.96) + (fbm(x / 130, z / 130, 61, 3) - 0.5) * 150, sea = smooth((edge - 690) / 95), bay = Math.max(smooth((128 - Math.hypot((x + 610) * 0.85, z - 510)) / 48), smooth((40 - Math.hypot(x + 522, z - 452)) / 26));
    h = lerp(h, -7, Math.max(sea, bay));
    for (const [px, pz, r] of PONDS) { const d = Math.hypot(x - px, z - pz) + (g2(x / 9, z / 9, 77) - 0.5) * 7; if (d < r + 22) h = lerp(-2.4, h, smooth((d - r + 5) / 25)); }
    rivers.forEach((R, k) => { const d = water[k][o] + (g2(x / 14, z / 14, 88) - 0.5) * 3; if (d < R.wide / 2 + 30) h = lerp(R.dry ? 2.4 : -2.3, h, smooth((d - R.wide / 2 + 2.5) / 30)); });
    heights[o] = h;
  }
  // The roads are graded: each takes the height of the ground along it, smoothed, and the ground beside it comes to meet it.
  const at = (x, z) => heightAt(heights, x, z), bridges = [], target = new Float32Array(GRID * GRID), near = new Float32Array(GRID * GRID).fill(99), heavy = new Float32Array(GRID * GRID);
  for (const line of roads) {
    const y = line.map(([x, z]) => at(x, z)), even = y.map((_, i) => { let s = 0, n = 0; for (let k = -10; k <= 10; k++) { const v = y[i + k]; if (v !== undefined) { s += Math.max(v, 1.3); n++; } } return s / n; });
    line.forEach(([x, z], s) => { for (let j = Math.floor((z + WORLD / 2 - 9) / STEP); j <= (z + WORLD / 2 + 9) / STEP; j++) for (let i = Math.floor((x + WORLD / 2 - 9) / STEP); i <= (x + WORLD / 2 + 9) / STEP; i++) { const d = Math.hypot(i * STEP - WORLD / 2 - x, j * STEP - WORLD / 2 - z), o = j * GRID + i; const k = 1 / (d * d * d + 0.2); if (d < near[o]) near[o] = d; if (d < 9) { target[o] += even[s] * k; heavy[o] += k; } } });
    // Where it meets a river, a bridge.
    let run = null;
    line.forEach(([x, z], s) => { const wet = rivers.some((R, k) => water[k][Math.round((z + WORLD / 2) / STEP) * GRID + Math.round((x + WORLD / 2) / STEP)] < R.wide / 2 + 3.5); if (wet) (run ??= [s, s])[1] = s; if ((!wet || s === line.length - 1) && run) { const [a, b] = [line[Math.max(0, run[0] - 1)], line[Math.min(line.length - 1, run[1] + 1)]], long = Math.hypot(b[0] - a[0], b[1] - a[1]); if (long > 6) bridges.push({ at: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], yaw: Math.atan2(b[0] - a[0], b[1] - a[1]), long: long + 7, ends: [even[Math.max(0, run[0] - 1)], even[Math.min(even.length - 1, run[1] + 1)]] }); run = null; } });
  }
  for (let o = 0; o < heights.length; o++) if (near[o] < 9) { const wet = rivers.some((R, k) => water[k][o] < R.wide / 2 + 3.5); if (!wet) heights[o] = lerp(target[o] / heavy[o], heights[o], smooth((near[o] - 2.4) / 6.5)); }
  // (A bridge over next to nothing is only in the way.)
  const deep = (b) => { let low = 99; for (let i = -6; i <= 6; i++) low = Math.min(low, at(b.at[0] + (Math.sin(b.yaw) * b.long * i) / 16, b.at[1] + (Math.cos(b.yaw) * b.long * i) / 16)); return Math.min(...b.ends) - low; };
  return { heights, road, water, rivers, roads, bridges: bridges.filter((b) => deep(b) > 1.2) };
}
export function heightAt(heights, x, z) {
  const u = clamp((x + WORLD / 2) / STEP, 0, GRID - 1.001), v = clamp((z + WORLD / 2) / STEP, 0, GRID - 1.001), i = Math.floor(u), j = Math.floor(v), f = u - i, g = v - j, o = j * GRID + i;
  return (heights[o] * (1 - f) + heights[o + 1] * f) * (1 - g) + (heights[o + GRID] * (1 - f) + heights[o + GRID + 1] * f) * g;
}
/** The top of a bridge at (x, z), or null where there is none. */
export function deckAt(bridges, x, z) {
  for (const b of bridges) { const dx = x - b.at[0], dz = z - b.at[1], c = Math.cos(b.yaw), s = Math.sin(b.yaw), along = dx * s + dz * c, across = dx * c - dz * s; if (Math.abs(across) < (b.wide ?? 2.5) && Math.abs(along) < b.long / 2) { const t = along / b.long + 0.5; return lerp(b.ends[0], b.ends[1], t) + (b.arch ?? 0.9) * Math.sin(Math.PI * t) + 0.06; } }
  return null;
}

const hex = (h) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
/** The color of the ground everywhere, and how thick the grass stands on it. */
export function groundColors(land) {
  const n = COLORS, out = new Uint8Array(n * n * 4), C = REGIONS.map((r) => ({ grass: hex(r.grass), dry: hex(r.dry), road: hex(r.road), rock: hex(r.rock), lush: r.lush })), sand = [214, 192, 150], snow = [236, 238, 242], c = [0, 0, 0], d = [0, 0, 0], q = [0, 0, 0], rk = [0, 0, 0], of = shareNet();
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const x = ((i + 0.5) / n - 0.5) * WORLD, z = ((j + 0.5) / n - 0.5) * WORLD, w = of(x, z), o = (j * n + i) * 4, g = Math.min(GRID - 1, Math.round((z + WORLD / 2) / STEP)) * GRID + Math.min(GRID - 1, Math.round((x + WORLD / 2) / STEP));
    let lush = 0; for (let a = 0; a < 3; a++) { c[a] = d[a] = q[a] = rk[a] = 0; for (let k = 0; k < C.length; k++) { c[a] += w[k] * C[k].grass[a]; d[a] += w[k] * C[k].dry[a]; q[a] += w[k] * C[k].road[a]; rk[a] += w[k] * C[k].rock[a]; } }
    for (let k = 0; k < C.length; k++) lush += w[k] * C[k].lush;
    const y = land.heights[g], sx = land.heights[Math.min(g + 1, land.heights.length - 1)] - y, sz = land.heights[Math.min(g + GRID, land.heights.length - 1)] - y, steep = Math.hypot(sx, sz) / STEP, patch = fbm(x / 26, z / 26, 91, 3);
    let bare = clamp(smooth((patch - 0.40 - 0.42 * lush) / 0.10) + 0.0), grass = lush * (1 - bare) * (0.75 + 0.5 * patch);
    // The Downs lie in furrows, some of them already let.
    const crop = w[1]; if (crop > 0.35) { const s = Math.sin((x * 0.9 + z * 0.28) * 0.42 + Math.sin(z * 0.02) * 3), strip = g2(x / 42, z / 42, 17); if (strip > 0.52) { bare = Math.max(bare, 0.35 + 0.5 * smooth(s)); grass *= 0.12; } }
    for (let a = 0; a < 3; a++) c[a] = lerp(c[a], d[a], bare);
    const rock = smooth((steep - 0.62) / 0.4), high = smooth((y - 58 - 14 * patch) / 14) * (1 - smooth((steep - 1.15) / 0.5)), shore = smooth((1.5 + patch - y) / 1.0), path = 1 - smooth((land.road[g] - 2.1 - patch * 1.4) / 1.5);
    let town = 0; for (const R of REGIONS) { const r = Math.hypot(x - R.at[0], z - R.at[1]); if (r < 26) town = Math.max(town, 1 - smooth((r - 7 - 9 * patch) / 3.5)); }
    for (let a = 0; a < 3; a++) { c[a] = lerp(c[a], rk[a], rock); c[a] = lerp(c[a], snow[a], high); c[a] = lerp(c[a], sand[a], shore); c[a] = lerp(c[a], q[a], Math.max(path, town * 0.9)); out[o + a] = c[a]; }
    out[o + 3] = 255 * clamp(grass * (1 - rock) * (1 - high) * (1 - shore) * (1 - path) * (1 - town));
  }
  return out;
}
/** How painted the land is: each region by its own `freed` (0 to 1), in patches while it is not wholly so. */
export function paintMap(freed, out = new Uint8Array(PAINT_SIZE * PAINT_SIZE)) {
  const n = PAINT_SIZE, f = REGIONS.map((r) => freed[r.id] ?? 1), of = shareNet();
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const x = ((i + 0.5) / n - 0.5) * WORLD, z = ((j + 0.5) / n - 0.5) * WORLD, w = of(x, z); let v = 0; for (let k = 0; k < w.length; k++) v += w[k] * f[k]; const p = fbm(x / 58, z / 58, 131, 3); out[j * n + i] = 255 * clamp(smooth((v * 1.18 - p * 0.95 + 0.12) / 0.26)); }
  return out;
}
export { fbm, g2 };
