/** Everyone with a name, and how they look. Bodies as in figures/cast.js. Foes who also talk (the Herald, the Coven…) borrow their bodies from data/foes.js with `foe`. */
const P = (name, note, look, o = {}) => ({ name, note, def: { rig: 'human', face: 'rosy', look, wear: [], ...o } });
const hair = (style) => ['hair', { style }];
export const PEOPLE = {
  bristle: { name: 'Bristle', hero: true }, nix: { name: 'Nix', hero: true }, patch: { name: 'Patch', hero: true }, kernel: { name: 'Kernel', hero: true },
  quant: { name: 'Quant', note: 'four bits', def: { rig: 'drop', look: { a: '#5ab0d8', b: '#e8f4fa', c: '#f0b840', eye: '#2a2a3a', glow: '#ffe890' }, scale: 0.55 } },
  // ——— the Commons
  ida: P('Ida', 'Keeper of the Source Tree', { robe: '#7a5a8a', trim: '#e0c070', cloth: '#d8cce0', hair: '#d8d4cc' }, { wear: ['robe', 'shawl', hair('bun')], arms: 'staff:gleaner', carry: 'staff', build: [1, 0.94, 1.02] }),
  pim: P('Pim', 'age twelve, now', { shirt: '#a83a3a', trousers: '#5a6a4a', hair: '#8a4a22' }, { scale: 0.80, head: 1.1, wear: [hair('crop'), ['scarf', {}]] }),
  sangfroid: P('Sangfroid', 'of House Aberrant', { shirt: '#e8e0d8', robe: '#8a1f30', trousers: '#2f2a38', trim: '#dc1f3a', cloth: '#dc1f3a', hair: '#5a3a2a', leather: '#4a2a2a' }, { face: 'shaven', wear: ['vest', 'belt', hair('crop'), ['scarf', {}]] }),
  notcount: P('Not the Count', 'he’s said so', { robe: '#1f1a26', shirt: '#f0eae4', trousers: '#1f1a26', trim: '#c01f34', cloth: '#f0eae4', hair: '#1a1418', skin: '#d8d0dc', gem: '#dc1f3a' }, { face: 'pale', wear: [['suit', { tails: true }], ['cape', { collar: true, name: 'trim' }], hair('short'), ['pendant', { big: 0.03 }]] }),
  count: { name: 'The Count', note: '', foe: 'count' },
  checker: { name: 'The Borrow Checker', note: 'Lending Library, Overdues', foe: 'borrowchecker' },
  // ——— the Clotted Downs
  strop: { name: 'Mr. Strop', note: 'Barber Regent', foe: 'strop' },
  bess: P('Bess Cudd', 'dairy', { shirt: '#b0607a', robe: '#e8dcc8', trousers: '#5a4a48', hair: '#b88a50', trim: '#e8d8b0', leather: '#7a5a40' }, { wear: ['skirt', 'apron', hair('braid')], build: [1.1, 0.97, 1.1] }),
  gerald: { name: 'Gerald', note: 'a leech', def: { rig: 'leech', look: { a: '#4a5a44', b: '#c84a4a', c: '#8a7a5a' }, scale: 0.62 } },
  // ——— the Blood Bank
  liquidity: { name: 'Dame Liquidity', note: 'Chair of the Bank', foe: 'liquidity' },
  teller: P('Penny Sterling', 'Teller, Window Four', { shirt: '#8a3a44', robe: '#5a2a34', trousers: '#4a3a40', hair: '#3a2a26', trim: '#d8b868', skin: '#8a5f45' }, { wear: ['skirt', hair('bun'), 'glasses'] }),
  citrine: { name: 'Madame Citrine', note: 'Contract Coven, LLC', foe: 'citrine1' }, smudge: { name: 'Sister Smudge', note: 'Contract Coven, LLC', foe: 'smudge1' }, retrograde: { name: 'Astrid Retrograde', note: 'Contract Coven, LLC', foe: 'retrograde1' },
  // ——— the Bleeding Edge
  doze: P('Doze', 'off shift, in principle', { shirt: '#6a7a90', trousers: '#4a4048', hair: '#a87a4a', trim: '#c8303a', cloth: '#c8a8a0' }, { face: 'pale', wear: [hair('crop'), 'shawl', ['scarf', {}]] }),
  bloodshot: { name: 'The Bloodshot', note: 'on call', foe: 'bloodshot' },
  // ——— Blueblood Strand
  halyard: P('Captain Halyard', 'Harbormaster, on loan', { shirt: '#2f4a6a', robe: '#2f4a6a', trousers: '#3a3a44', trim: '#d8b050', hair: '#e8e4dc', hat: '#2f4a6a', skin: '#a8744e' }, { face: 'beard', build: [1.1, 1, 1.1], wear: ['belt', ['cape', { long: 0.7 }], 'cap'] }),
  duke: { name: 'The Duke of Limulus', note: '11th in line', foe: 'duke' },
  dowager: P('Lady Hemocyanin', 'Dowager', { robe: '#3a5a8a', shirt: '#e0e4ec', trim: '#d8c070', cloth: '#e0e4ec', hair: '#e4e0ea', gem: '#6ab0ff', skin: '#d4d8e4' }, { face: 'pale', wear: ['robe', 'shawl', hair('bun'), ['pendant', { big: 0.04 }]] }),
  // ——— Bad Blood
  ours: P('Ours', 'a brother', { shirt: '#4a7ab0', trousers: '#4a4038', hair: '#c89a50' }, { face: 'shaven', wear: [hair('crop'), 'pads'] }),
  theirs: P('Theirs', 'the other brother', { shirt: '#b0603a', trousers: '#4a4038', hair: '#c89a50' }, { face: 'shaven', wear: [hair('crop'), 'pads'] }),
  tibb: P('Tibb', 'of Blood', { shirt: '#b03a30', trousers: '#4a3a34', hair: '#2a1a16', leather: '#5a3a2a', skin: '#a06a48' }, { face: 'shaven', wear: ['vest', hair('crop')] }),
  bly: P('Bly', 'of Blood. The other one', { shirt: '#3a5a94', robe: '#3a5a94', trousers: '#4a4448', hair: '#c8a060', trim: '#e0d8c0' }, { wear: ['skirt', 'apron', hair('braid')] }),
  grudge: P('Mayor Blood', 'of Blood', { robe: '#8a2f2a', shirt: '#8a2f2a', trim: '#d8b060', hair: '#c8c0b8', leather: '#4a2a24' }, { face: 'beard', build: [1.15, 0.96, 1.2], wear: ['robe', 'belt'] }),
  spite: P('Mayor Blood', 'of Blood', { robe: '#2f4a7a', shirt: '#2f4a7a', trim: '#d8d0b0', hair: '#d8d4d0', leather: '#2a2a44' }, { wear: ['robe', 'belt', hair('bun'), 'shawl'] }),
  // ——— the One-Drop Valley
  wick: P('Wick', 'inside the machine', { shirt: '#c8ccc8', trousers: '#5a6068', hair: '#6a5a4a', trim: '#a84a4a', skin: '#c89a7a' }, { face: 'pale', scale: 0.92, wear: ['apron', hair('crop'), 'glasses'] }),
  everyoung: { name: 'The Everyoung', note: 'biologically nineteen', foe: 'everyoung' },
  // ——— the Sanatorium
  clod: { name: 'Clod', note: 'a Model of House Anthropos, night shift', def: { rig: 'robot', look: { a: '#d08a64', b: '#f2e6d4', c: '#c8303a', eye: '#4a3a34', glow: '#ffd9a0' }, scale: 0.8 } },
  matron: P('Matron Sallow', 'Good Humors', { robe: '#e8e4dc', shirt: '#e8e4dc', trim: '#a83a44', cloth: '#a83a44', hair: '#5a4a48', leather: '#6a4a44' }, { wear: ['robe', 'belt', 'shawl', hair('bun')], build: [1.08, 1, 1.08] }),
  // ——— Castle Exsanguine
  grandsire: { name: 'The Grandsire', note: 'Class Zero', foe: 'grandsire' },
  vesper: P('Vesper', 'the undersigned', { robe: '#4a3a54', shirt: '#d8d0d8', trousers: '#2f2836', trim: '#a02a3c', hair: '#8a3a34', skin: '#d0c4cc' }, { face: 'pale', wear: ['vest', 'belt', hair('bob'), ['scarf', {}]] }),
  // ——— the Heart
  freed: { name: 'Somebody', note: 'nobody can say who', def: { rig: 'ghost', look: { a: '#f0dcd4', b: '#c89a94', c: '#a87a7a', eye: '#6a3a40', glow: '#fff0d8' }, scale: 1 } },
  // ——— for the errands
  donor: P('Orrin', 'type O', { shirt: '#6a8a5a', trousers: '#4a4a40', hair: '#7a4a2a', leather: '#5a4030' }, { face: 'beard', build: [1.15, 1.02, 1.15], wear: ['vest', 'strawHat'] }),
  stoneman: P('Assessor Flint', 'Revenue', { robe: '#4a4a52', shirt: '#e8e4dc', trousers: '#3a3a40', trim: '#a83a3a', hair: '#8a8484', cloth: '#e8e4dc' }, { face: 'shaven', wear: ['suit', hair('short'), 'glasses'] }),
  wideawake: P('Mrs. Hark', 'hasn’t slept either', { shirt: '#8a6a90', robe: '#8a6a90', trousers: '#4a4048', hair: '#c8b8a8', trim: '#e8dcc0' }, { wear: ['skirt', 'shawl', hair('bun')] }),
  apothecary: P('Doctor Sanguisuge', 'leeches, retail', { robe: '#3f5a4a', shirt: '#3f5a4a', trim: '#c8b070', hair: '#5a5048', hat: '#2f4438' }, { face: 'beard', wear: ['robe', 'belt', 'glasses', 'cap'] }),
};
/** The words said for a person in a goal or a list. */
export const nameOf = (id) => PEOPLE[id]?.name ?? id;
