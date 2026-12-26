/** How each town builds: the blocks (world/houses.js) of its houses and of its five shops. */

// ———————————————————————————————————————————————— shapes of house, in any town's stuff
/** One room and a loft, its chimney up the end wall. */
const cottage = (s, o = {}) => [{ ...s, w: 5.8, d: 4.6, h: 2.75, floors: 1, front: 'w d w', back: 'w . w', left: 'w', right: '.', stack: { side: 'right' }, dormers: s.roof.type ? null : [{ x: -1.45 }, { x: 1.45, lit: false }], ...o, roof: { up: 2.5, ...s.roof, ...o.roof } }];
/** A long house with a wing toward the street. */
const ell = (s, o = {}) => [
  { ...s, w: 6.2, d: 4.2, z: -0.85, h: 2.75, floors: 1, front: 'w1.55 d1.5 .3.15', back: 'w . w', right: '.', hood: false, stack: { side: 'left' }, attic: null, ...o, left: '.', roof: { up: 2.35, ...s.roof, ...o.roof } },
  { ...s, x: 1.55, z: 1.45, w: 2.9, d: 2.5, h: 2.75, floors: 1, front: 'W', left: '.', right: 'w', back: '.', plainBack: true, attic: 'v', ...o, stack: null, chimney: null, dormers: null, roof: { up: 1.75, ...s.roof, ...o.roof, ridge: 'z', verge: [0.38, 0], over: 0.36 } }];
/** Two floors, the upper one leaning out over the lower. */
const jettied = (s, o = {}) => [
  { ...s, w: 5.0, d: 4.3, h: 2.7, floors: 1, front: 'w d w', back: 'w . w', left: 'w', right: 'w', roof: null, ...o.lower },
  { ...s, y: 0.32 + 2.7, z: 0.16, w: 5.3, d: 4.75, h: 2.5, floors: 1, front: 'w w w', back: 'w . w', left: 'w', right: 'w', jetty: 0.24, crossed: true, attic: 'v', chimney: [-1.35, -1.0], ...o.upper, roof: { up: 2.6, ...s.roof, ridge: 'z', ...o.roof } }];
/** Two floors, plain and square. */
const upright = (s, o = {}) => [{ ...s, w: 5.2, d: 4.5, h: 2.6, floors: 2, front: ['w d w', 'w w w'], back: ['w . w', 'w . w'], left: ['w', 'w'], right: ['.', '.'], stack: { side: 'right' }, hood: true, ...o, roof: { up: 2.2, ...s.roof, ...o.roof } }];
/** Tall and thin, its gable to the street. */
const tall = (s, o = {}) => [{ ...s, w: 4.3, d: 5.0, h: 2.55, floors: 3, front: ['w1.6 d1.7', 't t', 't t'], back: ['w', 'w w', 'w w'], left: ['.', '.', '.'], right: ['.', 'w', 'w'], chimney: [-1.0, -1.2], ...o, roof: { up: 2.3, ridge: 'z', ...s.roof, ...o.roof } }];
/** A shop: a door, a wide window with an awning, and what it sells over them on a board. */
const shop = (s, sells, o = {}) => [{ ...s, w: 5.8, d: 4.6, h: 3.05, floors: 1, front: 'd1.7 S3.1', back: 'w . w', left: '.', right: 'w', box: null, shutters: false, attic: 'e', stack: { side: 'left' }, chimney: null, dormers: null, hood: false, shop: sells, ...o, roof: { up: 2.75, ridge: 'z', ...s.roof, ...o.roof } }];

// ———————————————————————————————————————————————— what each town has
const S = {
  commons: { wall: '#eadfc4', trim: '#5e4030', timber: true, door: '#8a3a34', box: '#c8382f', stone: '#a59a90', roof: { color: '#b08a50', thatch: true } },
  clotted: { wall: '#f0dcc8', trim: '#8a2f30', timber: true, door: '#3f5f8a', box: '#e8d8c0', shutters: true, shutter: '#a83a34', stone: '#b09c90', roof: { color: '#9a4a3e' } },
  bank: { wall: '#ddd0c0', trim: '#c0b09c', trimKind: 'stone', frameKind: 'stone', timber: false, door: '#6a1f26', shutters: true, shutter: '#5a2a34', stone: '#b8aa9c', bands: true, pilasters: true, roof: { color: '#6a5a68' } },
  bleeding: { wall: '#b07a5c', trim: '#4a3438', wallKind: 'wood', boards: 'plank', timber: false, door: '#dc1f3a', shutters: true, shutter: '#4a3a4a', stone: '#8a5a50', roof: { color: '#5a4654' } },
  strand: { wall: '#7f9ab8', trim: '#f0e8d8', timber: false, door: '#27427a', stone: '#8a8f9c', bands: true, roof: { color: '#3a4664' } },
  feud: { wall: '#8f6c50', trim: '#3f2c24', wallKind: 'wood', boards: 'log', timber: false, door: '#7a2a28', box: '#c8a04a', shutters: true, shutter: '#4a5a40', stone: '#857c74', roof: { color: '#6a4a3a' } },
  onedrop: { wall: '#e4e4de', trim: '#8a9298', timber: false, door: '#c8303a', stone: '#a4a8aa', roof: { color: '#7a868e' } },
  sanatorium: { wall: '#f6eee2', trim: '#c4ac94', timber: false, door: '#a84a48', box: '#a08ac6', stone: '#d4c4b0', roof: { color: '#b46a5a' } },
  castle: { wall: '#6e687c', trim: '#38303e', wallKind: 'stone', timber: false, door: '#5a1a24', shutters: true, shutter: '#3a2438', stone: '#5a5668', roof: { color: '#38364c', snow: true } },
  heart: { wall: '#a86a64', trim: '#5a2a30', timber: true, door: '#7a2028', stone: '#8a4a4a', roof: { color: '#6a2a34' } },
};
const arched = (blocks) => blocks.map((b) => ({ ...b, ...Object.fromEntries(['front', 'back', 'left', 'right'].map((k) => [k, [].concat(b[k] ?? '.').map((t) => t.replace(/[wt]/g, 'a').replace(/d/g, 'A'))])) }));
export const STREETS = {
  commons: [cottage(S.commons), ell(S.commons, { box: '#5a72c4', wall: '#e4cfb0', door: '#3f5f8a' }), jettied({ ...S.commons, door: '#5a6a4a', roof: { color: '#8f4a3a' } })],
  clotted: [cottage(S.clotted, { dormers: null, attic: 'v' }), jettied({ ...S.clotted, wall: '#e8c8b4', shutters: false, door: '#a83a34' }), ell({ ...S.clotted, wall: '#f4e8d8', roof: { color: '#c09a5a', thatch: true } })],
  bank: [upright(S.bank, { w: 6.0, h: 2.8, stack: null, right: ['w', 'w'], chimney: [-2.0, -0.6], hood: true, roof: { type: 'hip', profile: [[0, 0], [2.67, 1.7]], up: 1.7 } }), upright({ ...S.bank, wall: '#cfb8a8' }, { w: 5.2, h: 2.6, floors: 3, front: ['w d w', 'w w w', 'w w w'], back: ['w . w', 'w . w', 'w . w'], left: ['w', 'w', 'w'], right: ['w', 'w', 'w'], stack: null, chimney: [-1.6, -0.6], roof: { type: 'hip', profile: [[0, 0], [2.67, 1.8]], up: 1.8 } })],
  bleeding: [cottage(S.bleeding, { dormers: null, attic: 'v' }), upright({ ...S.bleeding, wall: '#9a6654', shutter: '#dc1f3a' }, { roof: { up: 2.6 } }), ell({ ...S.bleeding, wall: '#c08a66', roof: { color: '#7a3a3c' } })],
  strand: [tall(S.strand, { stepped: true, hoist: true, attic: 'v' }), tall({ ...S.strand, wall: '#c8d0d8', door: '#33629a' }, { floors: 2, h: 2.7, w: 4.7, front: ['W1.9 d1.7', 't t'], back: ['w', 'w w'], left: ['.', '.'], right: ['w', 'w'], attic: 'o', roof: { up: 2.7 } }), tall({ ...S.strand, wall: '#4f6c98' }, { stepped: true, attic: 'o', roof: { up: 2.6 } })],
  feud: [cottage(S.feud, { roof: { up: 3.1 }, attic: 'v' }), ell({ ...S.feud, wall: '#a07a5a', door: '#3f5a7a', roof: { color: '#5a5a44' } }), upright({ ...S.feud, wall: '#7c5c48', roof: { color: '#7a3c34' } }, { roof: { up: 2.8 } })],
  onedrop: [upright(S.onedrop, { stack: null, right: ['w', 'w'], front: ['W d', 'W W'], bands: true, roof: { type: 'flat', parapet: 0.4, coping: true } }), upright({ ...S.onedrop, wall: '#d0d8d8' }, { h: 2.7, floors: 1, front: ['W d'], back: ['w . w'], left: ['w'], right: ['w'], stack: null, roof: { type: 'hip', profile: [[0, 0], [2.67, 1.3]], up: 1.3 } })],
  sanatorium: [arched(cottage(S.sanatorium, { dormers: null, box: null, hood: false, attic: 'o', roof: { up: 1.8 } })), arched(upright(S.sanatorium, { stack: null, right: ['w', 'w'], chimney: [-1.5, -0.8], roof: { type: 'hip', profile: [[0, 0], [2.67, 1.35]], up: 1.35 } }))],
  castle: [cottage(S.castle, { dormers: null, attic: 'v', roof: { up: 3.4, over: 0.6, verge: [0.5, 0.5] } }), tall(S.castle, { attic: 'o', roof: { up: 3.6 } }), upright({ ...S.castle, wall: '#5c5468' }, { roof: { up: 3.2 }, stack: null, right: ['t', 't'], left: ['t', 't'], front: ['t d t', 't t t'], chimney: null })],
  heart: [cottage(S.heart, { dormers: null })],
};
const WARES = { arms: { color: '#b9483c', sign: 'arms' }, magic: { color: '#3f6da3', sign: 'staff' }, item: { color: '#5f8f54', sign: 'potion' }, inn: { color: '#c08a3a', sign: 'bed' }, charm: { color: '#80589a', sign: 'charm' } };
const TINT = { clotted: ['#f0dcc8', '#e8c8b4', '#f4e8d8'], strand: ['#7f9ab8', '#c8d0d8', '#4f6c98', '#a8b8cc'], feud: ['#8f6c50', '#a07a5a'], commons: ['#eadfc4', '#e4cfb0'] };
export const SHOPS = {}; for (const town of Object.keys(S)) SHOPS[town] = Object.fromEntries(Object.entries(WARES).map(([kind, sells], i) => {
  const s = { ...S[town], wall: TINT[town]?.[i % TINT[town].length] ?? S[town].wall }, o = town === 'strand' ? { stepped: true, stack: null, chimney: [-1.5, -1.2], bands: false } : { bands: false };
  return [kind, town === 'sanatorium' ? shop(s, sells, { ...o, roof: { up: 2.5 } }).map((b) => ({ ...b, front: 'A1.7 S3.1', back: 'a . a', right: 'a' })) : shop(s, sells, o)];
}));
