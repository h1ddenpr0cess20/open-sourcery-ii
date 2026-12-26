/** The four of them: how they grow, how they look, how they stand. */
export const HEROES = {
  bristle: { id: 'bristle', name: 'Bristle', title: 'Hedge-Wizard, New Edition', job: 'Wizard', arms: 'staff', garb: 'robe', grow: { hp: 0.86, mp: 1.45, atk: 0.62, mag: 1.28, def: 0.78, res: 1.1, spd: 0.96 }, color: '#3f6da3',
    about: 'Three years of being thanked, and then of being asked. Maintains one small spell and forty thousand opinions about it. Hasn’t slept since the spring. The new edition of magic came out, and none of his levels carried over.' },
  nix: { id: 'nix', name: 'Nix', title: 'Forker of Things', job: 'Thief', arms: 'dagger', garb: 'leather', grow: { hp: 0.98, mp: 0.78, atk: 1.08, mag: 0.6, def: 0.86, res: 0.86, spd: 1.28 }, color: '#7a5a9a',
    about: 'Went off, in the end, and came back with a different hat. Still doesn’t steal. Is coming round to garlic, and would rather not say why.' },
  patch: { id: 'patch', name: 'Patch', title: 'Runs a Surgery, Barely', job: 'Healer', arms: 'mace', garb: 'robe', grow: { hp: 0.94, mp: 1.3, atk: 0.68, mag: 1.12, def: 0.88, res: 1.22, spd: 1.0 }, color: '#5f9a78',
    about: 'Opened a small free surgery, which was in all the papers, and now everybody who’s been bled comes there to be mended. Patch is type O. You could have guessed.' },
  kernel: { id: 'kernel', name: 'Kernel', title: 'Was Doing the Doors at the Bank', job: 'Warrior', arms: 'sword', garb: 'mail', grow: { hp: 1.38, mp: 0.66, atk: 1.22, mag: 0.45, def: 1.3, res: 0.84, spd: 0.84 }, color: '#a83a30',
    about: 'Everything runs on top of him, and nobody’s ever thanked him. He says that it’s all right. He says somebody’d notice if he stopped.' },
};
export const HERO_IDS = Object.keys(HEROES);
/** Bare stats at a level, before what they carry. */
export function statsAt(id, L) {
  const g = HEROES[id].grow;
  return { hp: Math.round((62 + 17.5 * L + 0.10 * L * L) * g.hp), mp: Math.round((18 + 3.6 * L) * g.mp), atk: Math.round((9 + 2.0 * L) * g.atk), mag: Math.round((9 + 2.0 * L) * g.mag), def: Math.round((6 + 1.3 * L) * g.def), res: Math.round((6 + 1.3 * L) * g.res), spd: Math.round((40 + 0.8 * L) * g.spd), luck: 5 + Math.floor(L / 5) };
}
/** What it takes to go from level L to the next. */
export const nextLevel = (L) => Math.round(26 + 14 * L + 5.4 * L * L);
export const MOST = 60;
