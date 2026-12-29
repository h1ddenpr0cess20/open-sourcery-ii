# Open Sourcery II

**Written in Blood. Some of it's still wet.** A darker watercolor open-world JRPG that runs in a browser, and the sequel to [Open Sourcery](https://github.com/h1ddenpr0cess20/open-sourcery). A stupidly fast new magic called Blood has started writing itself, small things that everybody relied on are going missing, and a wizard who maintains one small spell isn't feeling very well.

![The title screen: four heroes on a village green at dusk, under a red title that drips](docs/pictures/title.jpg)

| | |
|---|---|
| ![The Bloodshot, a sleepless eye on a tower, over the camp at the Bleeding Edge](docs/pictures/bloodshot.jpg) | ![A blood moon breaking over a flying eye with bags under it](docs/pictures/moon.jpg) |
| ![Vesper, the undersigned, who is an intern](docs/pictures/talk.jpg) | ![The Blood Bank, with a round vault door behind its columns](docs/pictures/bank.jpg) |

You don't have to play the first one before this, but this gives away how it ends.

## Play

Needs Node 22.12 or newer, and a browser with WebGL 2.

```bash
npm install
```

```bash
npm run dev
```

Then open <http://localhost:5199>. `npm run build` makes a `dist` folder that any web server can hand out.

| | Keyboard and mouse | Gamepad | Touch |
|---|---|---|---|
| Walk, run | WASD or arrows, Shift | Left stick or D-pad; hold X, or click the stick | Left thumb |
| Look, closer or further | Drag, wheel | Right stick or LB and RB; RT and LT; click the stick to look ahead | Right thumb |
| Talk, open, go in | E, Enter or Space | A | Tap |
| Your book, the map | Tab, M | Y, View | The buttons |

The buttons are shown by the names your controller gives them (Xbox, PlayStation, or Nintendo). The Controller page of your book changes what each one does, tips the right stick the other way, and turns the rumble off. A browser only sees a controller once a button on it has been pressed.

The game saves in the browser, at every step of the story, at every Mirror, and once a minute.

## What is in it

- **A story in three chapters**: 56 scenes across ten regions, 8 errands, 31 lost Pages to find, and three endings that differ by the license you write.
- **Blood magic**: when the paint runs out you can go on casting, and it comes out of you. Some spells take it on purpose. They are very fast and you will feel marvelous, and that is how you will know to sit down.
- **The Bloodshot**: an eye on a tower that has been on call for three years. It can be fought. It can also be allowed to go to sleep.
- **Four heroes** from the first game, older: Bristle the wizard, Nix the thief, Patch the healer, and Kernel the warrior.
- **Seven pigments**, one of them new, that mix into 21 effects; 38 arms, 23 garments, and 22 charms, all drawn as worn.
- **45 foes**, 16 of them bosses: leeches, a duke with blue blood, a very old man who intends not to be, and a borrow checker who would like it back.
- **26 pieces of music**, played as they are written, by the browser. The strings, bells, choir, drums, and the room they are in come from [madness-engine](https://github.com/h1ddenpr0cess20/madness-engine)’s sound synthesis.
- **Voices** for the whole story, the townsfolk, and the bosses: 68 of them, all American. Everyone who was in the first game sounds the way they did there. They are AI-generated, with ElevenLabs. The settings have a slider for them, and the game plays the same without them.

It is a comedy with paint-red blood in it: splashes, leeches, vampires, a barber, and one heart the size of a church. There is no gore beyond that.

## What it is about

Who keeps the small things going that everybody stands on, what it takes out of them, and whether anyone has said thank you. It is satire. Its barons, barbers, and counts are invented, and nobody in it is a portrait of a real person. [Blood](https://github.com/anomalyco/blood) is a real programming language, by the makers of OpenCode, who have nothing to do with this game. [docs/sources.md](docs/sources.md) says what each part comes from, what is only reported, and what is made up.

The game was written, painted, and scored in code by Claude, which is made by Anthropic.

## How it is made

The voices aside, there are no image, sound, or model files to load. It is all drawn from code, over the figure from [madness-engine](https://github.com/h1ddenpr0cess20/madness-engine), Paint Guy, whose brushwork sets the style for everything else.

| | |
|---|---|
| `src/paint` | The watercolor renderer (WebGL 2): washes, granulation, dark edges, paper, and a small fluid simulation for wet paint |
| `src/figures` | People, from Paint Guy's figure, and twenty-odd creatures |
| `src/world` | The land, towns, trees, weather, and light |
| `src/battle` | The rules of a fight (`engine.js`, plain logic), and the stage that acts them out |
| `src/fx` | Spells |
| `src/story` | The script, as plain text stage directions |
| `src/audio` | The songs, the instruments, and the player for the voices |
| `scripts/dub.mjs`, `scripts/dub` | Records the voices: who is cast as whom, and how each line is said |
| `src/core`, `src/field`, `src/ui` | The game itself, walking about, and the books and menus |

```bash
npm test
```

**When a line changes, its voice is out of date**, and it is only read until it is recorded again: `node scripts/dub.mjs --dry` lists what is new and what it will cost, and `node scripts/dub.mjs` records just that (it needs an `ELEVENLABS_API_KEY`). A test fails until it is done. To put the game on a host that would rather not have a thousand small files, run `node scripts/pack-voices.mjs` after `npm run build`: it joins the voices into packs of about 1 MB. All text is in American English.

The tests check that everything in the story can be walked to, that everyone in it exists, that fights at each level can be won, and that no tune drops a beat. `node scripts/playthrough.cjs 0 56` (with `npm run dev` going, and Playwright about) plays the whole story by itself, and `node scripts/pad.cjs` plays the start, the books, a shop, and a fight with nothing but a made-up controller.

More scripts look for what the eye would catch, and need no browser: `pieces.mjs` (parts of a model that float apart from the rest), `clip.mjs` (weapons, arms and clothes that go through people), `places.mjs` (things in the towns that go through one another), `feet.mjs` (feet in the ground on slopes) and `spots.mjs` (room for every fight), each in `scripts`.
