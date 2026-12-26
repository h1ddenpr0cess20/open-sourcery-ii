/** What is sold, found and worn. `at` is the town (by its order in the story, 0 to 9) whose shops first have it; null means it is not for sale. */
const price = (t, k = 1) => Math.round((60 + 90 * t + 34 * t * t) * k / 10) * 10;

/** Arms: `[id, name, t, model, note, extra]`. Power goes by `t`; `extra` adds to it or changes it. `model` is figures/arms.js's. */
const ARMS = {
  staff: [
    ['hedgetwig', 'Hedge Twig', 0, 'twig', 'The same one. It’s had two new handles and a new twig.', { at: null }],
    ['goosequill', 'Second Orb', 0, 'first', 'It shows you what happened to the First Orb.', { boost: 'cad' }],
    ['lancet', 'The Lancet', 1, 'gleaner', 'For bleeding people. It’s also a very good journal.', { boost: 'bld' }],
    ['tallystick', 'Tally Stick', 2, 'toll', 'Split down the middle, half for you and half for the bank. The bank has got the longer half.', { boost: 'gam', luck: 4 }],
    ['nightly', 'The Nightly', 3, 'shard', 'It was built last night. It’s different from the one built the night before. Nobody has said how.', { boost: 'gam', spd: 5 }],
    ['blueblood', 'Harpoon, Retired', 4, 'anchor', 'It gave up harpooning, and is very shy about it.', { boost: 'cer', def: 8 }],
    ['divining', 'Hazel, Twice', 5, 'forkwood', 'Both villages say they planted the tree.', { boost: 'vir', spd: 3 }],
    ['pipette', 'The Great Pipette', 6, 'dowser', 'Accurate to one drop. The drop is accurate to nothing.', { boost: 'tit', mp: 30 }],
    ['bedside', 'Bedside Lamp', 7, 'window', 'Clod left it on for you.', { boost: 'tit', mp: 40, res: 10 }],
    ['nightshade', 'Ancestral Stake', 8, 'attention', 'In the family for nine hundred years. In the family *of* the family, technically. Mind the end.', { boost: 'pay', luck: 6 }],
    ['greatbrush', 'The Lifeline', 9, 'commons', 'Everybody who ever painted here had hold of it. You can still feel them pulling.', { at: null, boost: 'all', mp: 60, spd: 6 }],
  ],
  dagger: [
    ['breadknife', 'Two Bread Knives', 0, 'dagger', 'Still no bread.', { at: null }],
    ['fleams', 'The Fleams', 1, 'dagger', 'Made for bleeding horses. The horses send their regards.', { inflict: { id: 'bleed', chance: 0.2, turns: 2 } }],
    ['papercuts', 'Paper Cuts', 2, 'krystalDagger', 'A thousand of them, bound in twos.', { crit: 0.05, inflict: { id: 'bleed', chance: 0.2, turns: 3 } }],
    ['cuttingedge', 'The Cutting Edge', 3, 'eggDagger', 'It’s like the bleeding edge, but somebody’s tested it.', { crit: 0.07 }],
    ['pinchers', 'Two Pinchers', 4, 'graniteDagger', 'The crab said you could have them. He’d got others in.', { steal: 0.2 }],
    ['splitinfinitives', 'The Split Infinitives', 5, 'dagger', 'To boldly go into somebody’s ribs.', { crit: 0.08, spd: 3 }],
    ['sharps', 'The Sharps', 6, 'krystalDagger', 'Please put these in the yellow box when you’ve finished.', { inflict: { id: 'bleed', chance: 0.35, turns: 3 } }],
    ['bedpans', 'Hospital Corners', 7, 'graniteDagger', 'Two sheets, folded so hard that they hold an edge.', { crit: 0.08, steal: 0.2 }],
    ['garlicpress', 'Garlic Presses', 8, 'bananaDagger', 'They work on everyone. That’s the thing about garlic.', { crit: 0.12, luck: 10 }],
    ['forkedtongues', 'The Two Small Holes', 9, 'krystalDagger', 'It was a fork.', { at: null, crit: 0.16, spd: 8 }],
  ],
  sword: [
    ['gateblade', 'Gate Captain’s Sword', 2, 'sword', 'He handed it in when he left the gate. They found that it wouldn’t stay handed in.', { at: null }],
    ['redline', 'The Redline', 3, 'greatsword', 'Strike it out, and strike it out again.', {}],
    ['cutlass', 'Cutlass, Blue-Black', 4, 'katana', 'It’s got copper in it instead of iron. It’s very well bred.', { spd: 4 }],
    ['hatchet', 'Hatchet, Unburied', 5, 'giantSword', 'Both villages know exactly where it was. They’d been keeping an eye on it.', { crit: 0.06 }],
    ['bonesaw', 'The Second Opinion', 6, 'greatsword', 'The first opinion was the leeches.', { inflict: { id: 'sunder', chance: 0.25, turns: 2 } }],
    ['ironsupplement', 'Iron Supplement', 7, 'graniteSword', 'Take once daily, with orange juice, from the front.', { def: 12 }],
    ['heirloom', 'The Heirloom', 8, 'matthewsBlade', 'You didn’t ask for it, it’s hideous, and now it’s yours. That’s inheritance.', { crit: 0.08, boost: 'pay' }],
    ['copyleft', 'Bloodandiron', 9, 'giantSword', 'Speeches and majorities didn’t do it. Neither did this, in the end, but it helped with the door.', { at: null, boost: 'all', crit: 0.1, def: 16 }],
  ],
  mace: [
    ['novice', 'Novice’s Staff', 1, 'novice', 'Patch has never got round to a better one. There’s always a queue.', { at: null }],
    ['clothammer', 'The Clothammer', 2, 'morningstar', 'It breaks up clots. It also breaks up arguments, and, once, a table.', {}],
    ['hotwater', 'Hot-Water Bottle', 3, 'morningstar', 'On a stick. Full.', { heal: 0.06 }],
    ['ballast', 'Ballast', 4, 'morningstar', 'What keeps a ship upright is mostly weight in the right place.', { def: 8 }],
    ['peacepipe', 'The Olive Branch', 5, 'rain', 'It’s more of an olive *trunk*.', { mp: 24, heal: 0.08 }],
    ['centrifuge', 'The Centrifuge', 6, 'valve', 'Separates people into what they’re made of.', { boost: 'tit' }],
    ['charge', 'Charge Nurse', 7, 'marcsMorningstar', 'She charges.', { heal: 0.14, mp: 30 }],
    ['aspergillum', 'The Aspergillum', 8, 'clear', 'That’s really what it’s called. It flicks holy water, and it’s shaped like a mace, and nobody in the church ever says why.', { heal: 0.16, boost: 'tit' }],
    ['constitution', 'Strong Constitution', 9, 'constitution', 'Four and a half thousand words when you met it. It’s been working out.', { at: null, heal: 0.3, mp: 60 }],
  ],
};
/** Garb: `robe` for the wizard and the healer, `leather` for the thief, `mail` for the warrior. */
const GARB = {
  robe: [['homespun', 'Homespun Robe', 0, 'Spun at home. Taken in, let out, taken in.', { at: null }], ['ragpaper', 'Ragpaper Robe', 1, 'It takes a stain beautifully.', {}], ['smock', 'Barber’s Smock', 1, 'White, so that you can see how the day’s gone.', { guard: 'bld' }], ['campgown', 'Camp Blanket', 3, 'It’s got a red drop on it, and a hood. They give you one if you star the thing.', { spd: 2 }], ['oilskin', 'Oilskin', 4, 'Everything runs off it, including criticism.', { guard: 'cer' }], ['labcoat', 'Lab Coat', 6, 'Black, with a polo neck. The last owner was very confident.', { mp: 24 }], ['habit', 'Night Nurse’s Cloak', 7, 'Lined in red. It’s the real pattern.', { mp: 30, guard: 'pay' }], ['commonweave', 'Commonweave', 9, 'A thread from everyone. They’ve darned it.', { mp: 60, regen: true }]],
  leather: [['patchedcoat', 'Patched Coat', 0, 'More pockets than last time.', { at: null }], ['foxglove', 'Foxglove Leathers', 2, 'Good for the heart, in one particular amount.', {}], ['windbreaker', 'Edge Windbreaker', 3, 'It’s windy on the edge. It’s mostly people talking.', { spd: 3 }], ['sharkskin', 'Sharkskin Coat', 4, 'They can smell it from a mile off. The coat, I mean.', { spd: 3 }], ['scabbed', 'Scabbed Hide', 5, 'Leave it alone and it’ll get tougher.', { guard: 'bld' }], ['scrubs', 'Scrubs', 7, 'You could walk in anywhere.', { spd: 5 }], ['batwing', 'Batwing Jacket', 8, 'It was very big in the eighties. The *twelve*-eighties.', { spd: 6, guard: 'pay' }]],
  mail: [['captainsmail', 'Captain’s Mail', 2, 'He’s let it out a link.', { at: null }], ['strongbox', 'Strongbox', 2, 'It was the bank’s. He gave himself notice, and this.', {}], ['lamellar', 'Lamellar', 3, 'Layers. He takes them off one at a time and folds them.', {}], ['carapace', 'Carapace', 4, 'Four hundred and forty-five million years without a redesign.', { guard: 'cer' }], ['hemoplate', 'Hemoplate', 6, 'It gets harder when you’re cut.', { guard: 'bld' }], ['ironlung', 'Iron Lung', 7, 'He says it’s roomy.', { hp: 60 }], ['bloodstone', 'Bloodstone Plate', 8, 'Green, with a bit of red in it. A bit more red, now.', { guard: 'pay' }], ['bazaar', 'The Bazaar', 9, 'Ten thousand small plates, no two smiths alike, and it holds.', { at: null, regen: true }]],
};
/** Charms: one each, all odd. */
const CHARMS = [
  ['duck', 'Rubber Duck', 0, 300, { mag: 5 }, 'It’s seen things, since the first one.'], ['clover', 'Four-Leaf License', 1, 480, { luck: 10 }, 'Permission is hereby granted, and good luck to you.'], ['styptic', 'Styptic Pencil', 1, 560, { immune: ['bleed'] }, 'It stings. That’s how you know that it’s only a pencil.'], ['semver', 'Ring of Semver', 2, 700, { def: 6, res: 6 }, 'It’s stuck on nought.'], ['bloodmoney', 'Blood Money', 2, 900, { tokens: 0.35 }, 'It spends just the same. That’s the trouble with it.'],
  ['dotfiles', 'Dotfiles', 3, 1000, { spd: 7 }, 'Nobody else can use anything you have touched. You are very fast.'], ['earmuffs', 'Quiet Earmuffs', 3, 1100, { immune: ['hush', 'doubt'] }, 'Keep out prompts, pitches and podcasts.'], ['tideglass', 'Tideglass', 4, 1600, { boost: 'cer', guard: 'cer' }, 'A bit of the harbor, stopped.'], ['signet', 'Blue-Blooded Signet', 4, 1900, { luck: 14, res: 8 }, 'You’re eleven thousandth in line. So’s everyone.'],
  ['bloodbrother', 'Blood Brothers’ Thumb-Ring', 5, 2100, { atk: 12, mag: 12 }, 'It comes as a pair. They aren’t speaking.'], ['bloodtype', 'Type-O Tag', 5, 2300, { heal: 0.15 }, 'So that they know what to call you if you can’t say. “O.”'], ['nanotainer', 'Very Small Tube', 6, 2800, { mpcost: 0.85 }, 'It does everything from one drop. It doesn’t say *what* everything.'], ['monkbead', 'Worry Bead', 7, 3400, { res: 22, immune: ['weaken'] }, 'You worry it. It doesn’t worry back.'], ['ups', 'Small Battery', 7, 3600, { mp: 60 }, 'For when the lights go.'],
  ['garlic', 'Bulb of Garlic', 8, 4200, { guard: 'bld', immune: ['doubt'] }, 'Good for the blood pressure. Bad for the conversation.'], ['bloodruby', 'The Bleeding Heart', 8, 4800, { boost: 'bld', mag: 14 }, 'Somebody’s always got to care. It looks well on you.'],
  ['eyedrops', 'Eye Drops', null, 0, { crit: 0.08, immune: ['glare'], regen: true }, 'Gets the red out. It’s asleep now, thanks to you. *Shh.*'], ['keepfour', 'Teacup, Fourth', null, 0, { hp: 220, regen: true }, 'It’s chipped, and it’s been kept warm. You can’t think whose it was. You can’t throw it out.'], ['amber', 'Mosquito in Amber', null, 0, { atk: 26, mag: 26, spd: 5 }, 'It’s got somebody’s blood in it still. Whoever they were, they were *enormous*.'], ['footnote', 'Real Footnote', null, 0, { mag: 16, immune: ['doubt'] }, 'It leads somewhere. You checked.'], ['gerald', 'Gerald', null, 0, { hp: 80, immune: ['clot', 'bleed'] }, 'He’s a leech. He’s off duty.'], ['quantdrop', 'Four-Bit Drop', null, 0, { mpcost: 0.75 }, 'Almost all of it, in a quarter of the space.'],
];
/** Things used up. */
const USED = [
  ['ink', 'Vial of Red Ink', 0, 30, { heal: 110, to: 'ally' }, 'Restores 110 health. It’s ink. We’re *nearly* sure it’s ink.'], ['bottle', 'Half-Pint', 2, 120, { heal: 340, to: 'ally' }, 'Restores 340 health.'], ['barrel', 'The Full Eight Pints', 5, 420, { heal: 1000, to: 'ally' }, 'Restores 1,000 health.'], ['tube', 'Tube of Paint', 0, 60, { mp: 40, to: 'ally' }, 'Restores 40 pigment.'], ['palette', 'Loaded Palette', 4, 260, { mp: 120, to: 'ally' }, 'Restores 120 pigment.'], ['commit', 'Smelling Salts', 1, 90, { raise: 0.4, to: 'fallen' }, 'Gets one of the fallen up again, offended.'],
  ['linter', 'Clean Bandage', 1, 40, { cure: true, gift: { id: 'clot', turns: 3 }, to: 'ally' }, 'Clears up whatever is wrong with someone, and keeps the rest of them in.'], ['orangejuice', 'Orange Juice and a Biscuit', 1, 70, { heal: 90, mp: 20, to: 'ally' }, 'For after. Sit there until you’ve finished it.'], ['coffee', 'Black Coffee', 1, 90, { gift: { id: 'haste', turns: 4 }, to: 'ally' }, 'Hastens. It’s in the blood by now.'], ['bugreport', 'Thrown Bug Report', 1, 80, { pow: 1.9, pig: null, to: 'one', flat: true }, 'Steps to reproduce: like so.'], ['bloodorange', 'Blood Orange', 3, 160, { pow: 1.5, pig: 'bld', to: 'all', flat: true }, 'It goes *everywhere*.'], ['icebath', 'Ice Bath', 4, 200, { pow: 1.6, pig: 'cer', to: 'all', flat: true }, 'Somebody swears by it. Somebody swears *in* it.'], ['tent', 'Bedroll', 2, 220, { camp: true, to: 'party', field: true }, 'Rest anywhere there is a Mirror. Restores everyone.'], ['whitesage', 'Free-Range Sage', 3, 300, { cure: true, gift: { id: 'ward', turns: 3 }, to: 'party' }, 'Cures and wards the whole party. The Coven does charge friends now. It’s independent.'],
];
/** Things kept, that matter to somebody. */
export const KEYS = {
  sourcebook: ['The Lamp’s Lead', 'For Quant, who drifts. You keep hold of your end.'], ledgerleaf: ['A Leaf of the First Source', 'Torn as it was moved. “If you can see how to make it better, do.”'], redslip: ['Kernel’s Notice', '“We’re all family here.” It’s signed by a stamp.'], bluevial: ['Vial of Blue', 'From the Duke, with compliments. If anything in it is false, it’ll clot.'], truce: ['The Namespace Treaty', 'Two signatures. They’re the same name, so they’ve had to be colored in.'], label: ['A Label Without a Jar', '“GERALD. DO NOT USE.”'], teacup: ['The Fourth Cup', 'You put out four, every time. There are three of you.'], invitation: ['An Invitation', 'You’ve got to be asked. Somebody’s written “oh, go on, then.”'], oneletter: ['Letter, Unopened', 'It’s for the one at the gate. It’s got no name on it.'], pager: ['The Pager', 'It’s stopped. Hold it to your ear. *Nothing.* It’s lovely.'], sugar: ['Jar of Sugar Water', 'Somebody’s written “TRY THIS FIRST” on it.'], scarf: ['Half a Scarf', 'Red at one end, and at the other end, red, but not the *same* red.'],
};
const T = (t) => 3 + 5.1 * t + 0.10 * t * t;
export const ITEMS = {};
const put = (id, o) => { if (ITEMS[id]) throw new Error(`two things called ${id}`); ITEMS[id] = { id, ...o }; };
for (const [type, list] of Object.entries(ARMS)) for (const [id, name, t, model, note, x = {}] of list) {
  const { at = t, boost, crit, steal, heal, pig, inflict, status, ...stats } = x, magic = type === 'staff' || type === 'mace';
  put(id, { name, kind: 'arms', type, t, model, note, at, price: price(t, 1.25), stats: { atk: Math.round(T(t) * (type === 'staff' ? 0.45 : type === 'mace' ? 0.6 : type === 'sword' ? 1.12 : 1)), ...(magic ? { mag: Math.round(T(t) * (type === 'mace' ? 0.95 : 1.05)) } : {}), ...Object.fromEntries(Object.entries(stats).map(([k, v]) => [k, v + (k === 'atk' ? Math.round(T(t) * 0.45) : 0)])) }, boost, crit, steal, heal, pig, inflict });
}
for (const [type, list] of Object.entries(GARB)) for (const [id, name, t, note, x = {}] of list) {
  const { at = t, guard, regen, ...stats } = x, k = type === 'mail' ? 1.25 : type === 'leather' ? 0.95 : 0.78;
  put(id, { name, kind: 'garb', type, t, note, at, price: price(t), guard, regen, stats: { def: Math.round((2 + 2.7 * t) * k), res: Math.round((2 + 2.7 * t) * (type === 'robe' ? 1.15 : type === 'mail' ? 0.7 : 0.85)), hp: Math.round((4 + 9 * t) * k), ...stats } });
}
for (const [id, name, at, cost, x, note] of CHARMS) { const { boost, guard, crit, immune, tokens, regen, mpcost, heal, ...stats } = x; put(id, { name, kind: 'charm', at, price: cost, note, stats, boost, guard, crit, immune, tokens, regen, mpcost, heal }); }
for (const [id, name, at, cost, use, note] of USED) put(id, { name, kind: 'use', at, price: cost, use, note });
for (const [id, [name, note]] of Object.entries(KEYS)) put(id, { name, kind: 'key', at: null, price: 0, note });

/** The towns in the order of the story: what their shops have goes by this. */
export const TOWN_ORDER = ['commons', 'clotted', 'bank', 'bleeding', 'strand', 'feud', 'onedrop', 'sanatorium', 'castle', 'heart'];
/** What the `shop` of `town` has: its own tier and the one or two before it. */
export function stockOf(town, shop) {
  const t = TOWN_ORDER.indexOf(town), all = Object.values(ITEMS).filter((i) => i.at !== null && i.at <= t);
  const recent = (list, n) => list.sort((a, b) => b.at - a.at).slice(0, n);
  if (shop === 'arms') return ['sword', 'dagger'].flatMap((k) => recent(all.filter((i) => i.type === k), 3)).concat(['mail', 'leather'].flatMap((k) => recent(all.filter((i) => i.type === k), 2))).map((i) => i.id);
  if (shop === 'magic') return ['staff', 'mace'].flatMap((k) => recent(all.filter((i) => i.type === k), 3)).concat(recent(all.filter((i) => i.type === 'robe'), 2)).map((i) => i.id);
  if (shop === 'item') return all.filter((i) => i.kind === 'use').map((i) => i.id);
  if (shop === 'charm') return recent(all.filter((i) => i.kind === 'charm'), 6).map((i) => i.id);
  return [];
}
export const innPrice = (town) => 20 + 22 * TOWN_ORDER.indexOf(town);
