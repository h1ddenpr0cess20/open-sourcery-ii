/** Where things are out in the fields: treasure, the Pages of the Source, and spots to stand. Worked out from the land alone, the same every time, so that tests can check it. */
import { random } from '../paint/math.js';
import { REGIONS, region } from '../world/land.js';
import { ITEMS, TOWN_ORDER } from '../data/items.js';

/** The nearest spot to (x, z) with room for one to stand, `r` wide, clear of whoever is there already (`others`, [x, z, how wide]). */
export function room(world, x, z, r = 0.8, most = 14, others = []) { for (let ring = 0; ring < most; ring++) { const n = Math.max(1, ring * 7); for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2 + ring, X = x + Math.cos(a) * ring * 0.9, Z = z + Math.sin(a) * ring * 0.9, y = world.floor(X, Z); if (y > 0.3 && !world.solid(X, Z, r) && others.every(([a, b, w]) => Math.hypot(a - X, b - Z) > w + 0.38) && Math.abs(world.floor(X + 0.8, Z) - y) + Math.abs(world.floor(X, Z + 0.8) - y) < 1.5) return [X, Z]; } } return [x, z]; }
/** A place in the story, [region, east, south], out in the world. */
export const spot = (at) => { const [x, z] = region[at[0]].at; return [x + at[1], z + at[2]]; };

const roam = (world, R, rand, r0, r1, wide) => { for (let t = 0; t < 400; t++) { const a = rand() * 6.283, d = r0 + (r1 - r0) * Math.sqrt(rand()), x = R.at[0] + Math.cos(a) * d, z = R.at[1] + Math.sin(a) * d; if (Math.abs(x) > 770 || Math.abs(z) > 770 || world.region(x, z).id !== R.id) continue; const y = world.ground(x, z); if (y < 1.2 || !world.clear(x, z, wide) || Math.abs(world.ground(x + 2, z) - y) + Math.abs(world.ground(x, z + 2) - y) > 1.7) continue; return [x, z]; } return null; };
/** What lies about: chests, each with what is in it, and thirty-one pages. */
export function treasure(world) {
  const chests = [], pages = [];
  for (const R of REGIONS) {
    const t = TOWN_ORDER.indexOf(R.id), rand = random(R.id.length * 131 + t * 17 + 5), town = R.id === 'heart' ? 24 : 44, reach = Math.min(R.r * 0.86, 160);
    const near = (kind, extra = () => true) => { const l = Object.values(ITEMS).filter((i) => i.kind === kind && i.at !== null && Math.abs(i.at - t) <= 1 && extra(i)); return l.length ? l[Math.floor(rand() * l.length)].id : null; };
    const useful = () => near('use') ?? 'bottle', fine = ['charm', 'arms', 'garb'];
    for (let i = 0; i < 7; i++) { const at = roam(world, R, rand, town, reach, 1.6); if (!at) continue; const what = i === 1 || i === 4 ? { tokens: Math.round((60 + 130 * t + 26 * t * t) * (0.7 + rand() * 0.7) / 10) * 10 } : i === 2 || i === 5 ? { item: near(fine[(t + i) % 3], (x) => x.at >= t) ?? near('charm') ?? useful(), n: 1 } : { item: useful(), n: 2 + Math.floor(rand() * 2) }; chests.push({ id: `${R.id}-${i}`, region: R.id, at, yaw: rand() * 6.28, ...what }); }
    for (let i = 0; i < (R.id === 'heart' ? 4 : 3); i++) { const at = roam(world, R, rand, town * 0.8, reach, 0.9); if (at) pages.push({ id: `${R.id}-p${i}`, region: R.id, at }); }
  }
  return { chests, pages };
}
/** What is written on the backs of the pages, one each. */
export const PAGES = [
  '“Patches welcome.” Someone has added: “So are you.”', '“I wrote this in one night, and I’ve been explaining it for nine years.”', 'A drawing of a duck, by somebody aged fourteen. It has gotten a whole lot better.', '“If this helped you, tell someone. It doesn’t have to be me. …It *could* be me.”',
  'A recipe for blood pudding. In the margin: “do not tell Pim.”', '“Roses are red.” Under it: “See issue nine: *some* roses are red.”', 'A pressed leaf. It has bled a little, through eleven pages, and each of them has a paler leaf on it.', '“They asked for my blood type. I said ‘unsafe.’”',
  'A receipt for one pint. On the back: “Thank you. I got to see my granddaughter.”', '“You can’t pour from an empty cup. You *can* throw the cup.”', 'A very good map of the veins of the hand, labeled as if they were rivers.', '“Bus factor: one. Bus: on its way.”',
  '“We rewrote it. It’s faster. We don’t know what it did.”', 'A list of forty words you can’t say anymore, and next to each of them, what to say. The last one’s next to itself.', '“Do not oversell.” It’s been underlined so hard that it’s gone through.', '“Known gaps: *known*.”',
  '“My heart’s in it. Could somebody check whether it’s supposed to be?”', 'A love letter with the name left blank, and a note: “Template. Please adapt.”', '“It’s in my blood, I said, and my mother said, ‘No, honey, that’s jelly.’”', 'A family tree. Somebody has grafted on a cat.',
  '“Borrowed your ladder. Didn’t *move* it. It’s where it was.”', 'Two names and a thumbprint. The thumb had jelly on it, so that will have to do.', 'Six ways to stop a nosebleed, and one way to start.', '“Every one of these was somebody’s evening.”',
  '“I’m stepping back. It’s not anybody’s fault. There’s soup in the big pot.” Under that, in forty hands: “Thank you.”', 'A page with nothing on it but a warm ring, where a cup’s been.', '“Red sky at night: someone’s mixed too much. Leave it. It’s wonderful.”',
  '“You’re holding this. So that’s one.”', '“Lub.” You turn it over. “Dub.”', 'A list of names. It doesn’t say for what. You read all of them out, to be on the safe side.', '“If you can see how to make it better, do. If you can’t, sit down. Have a cookie. It’ll still be here.”',
];
