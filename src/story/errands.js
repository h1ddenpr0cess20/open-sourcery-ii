/**
 * Errands: smaller stories, taken up from whoever has a mark over them. `from` is the step of the main story after which they can be had; the first beat is the asking.
 */
import { beat } from './script.js';
export const ERRANDS = [
  { id: 'bloodshot', name: 'Forty Winks', from: 'e.chair', gives: 'Eye drops. And some quiet.', beats: [
    beat('q.eye1', 'Ask Doze about the great red eye', ['bleeding', 15, -5], { who: 'doze', cast: { doze: [0, -2.6] } }, `
      doze: I got the rota down off its nail. It’s only got the one name on it. It’s got the one name on it *every day*, for three years.
      doze: We never told it to stop. We said, “Keep an eye on things.” And it *did*.
      patch: It’s never been relieved?
      doze: It can’t be. It’s scared to blink. There’s something keeps *paging* it, from up on the north side, all night, and it goes round to look, and it’s nothing. And then it’s nothing again. Would you see what it is? I’d go. But I’ve got a headache behind both of my eyes. I can’t *think* where I got it.
      * Behind the tents, very slowly, with a noise like a wet boot, the Bloodshot turns to look at you. Then at the kettle. Then at you.`),
    beat('q.eye2', 'Find what keeps paging it, north of the camp', ['bleeding', -34, -62], { r: 9 }, `
      * It’s a small brass bell on a post, with a wire. Every time that the wind blows, it rings. There’s a label: “TEMPORARY. Will fix Monday.” It doesn’t say which.
      !fight bloodshoteye,bloodshoteye,sharpedge 14
      nix: All this time. It’s been up every single night for three years because of a *loose bell*.
      * {B} takes the bell off the post. The silence has got edges on it.
      !key pager`),
    beat('q.eye3', 'Tell the Bloodshot that it can stop', ['bleeding', 38, 26], { r: 8, cast: { bloodshot: [5, 5] } }, `
      !music shadow
      bloodshot: WHAT. WHAT IS IT. IS IT DOWN. IS IT *US*.
      bristle: It’s nothing. It’s all right. We’ve found your bell.
      bloodshot: IF THERE’S NO BELL HOW WILL I KNOW THAT IT’S NOTHING?
      patch: When did you last close?
      bloodshot: I DON’T CLOSE. I’M *HIGHLY AVAILABLE*. I’VE GOT FIVE NINES. I’VE GOT *SPOTS*. ARE THERE TWO OF YOU?
      patch: Everybody, listen. The more that it’s hit, the more awake it’ll be. *Don’t* fight it. Just get through it. Guard, and look after each other, and *hush*. If it’s left alone for three turns running, I think it’ll go off by itself.
      nix: And if we *do* hit it?
      patch: Then you’ll have to hit it a great deal, and you’ll feel dreadful.
      !fight bloodshot 16
      !music hope
      * The lid comes down like the curtain in a theater, all at once, with a bit of a bounce. The whole Edge goes dim, and blue, and cool.
      * It’s snoring. It’s got a surprisingly small snore.
      nix: *What if something happens?*
      kernel: *Then somebody’ll come and tell us, and we’ll get up. In turns. That’s what a rota’s for.*`),
    beat('q.eye4', 'Tell Doze. Quietly', ['bleeding', 15, -5], { who: 'doze', cast: { doze: [0, -2.6] } }, `
      * Doze is asleep standing up, against a barrel, smiling. There’s a new rota on the nail. It’s got nine names on it, and one of them’s only down for Sundays, and it says next to it, in big careful letters, “if it feels like it.”
      * You leave a blanket.
      !take pager
      !tokens 2200
      !quest done`),
  ] },
  { id: 'gerald', name: 'Wanted: Gerald', from: 's.free', gives: 'A friend in the medical profession.', beats: [
    beat('q.ger1', 'Ask Doctor Sanguisuge what is missing', ['clotted', -14, 14], { who: 'apothecary', cast: { apothecary: [0, -2.6] } }, `
      apothecary: There’s one short. I count them every night, and there’s thirty-nine Geralds.
      nix: Which one’s gone?
      apothecary: Gerald! He’ll have gone back to work. He can’t *settle*, now that he’s retired. He hears that there’s a swelling somewhere, and he’s off.
      apothecary: There’s only this.
      !key label
      quant: “Gerald, do not use.” That’s *sad*.`),
    beat('q.ger2', 'Look for a leech in the southern pastures', ['clotted', 32, 74], { r: 9, cast: { gerald: [0, -4] } }, `
      * He’s attached to a cow. The cow’s got a bad foot, and Gerald’s on the bad foot. They both look extremely peaceful.
      patch: He’s doing it *right*. That’s exactly where I’d have put him. Oh, you clever little— look out!
      !fight razorimp,razorimp,leech 7
      gerald: Mlem.
      patch: He says that it’s only a sprain.`),
    beat('q.ger3', 'Bring Gerald home', ['clotted', -14, 14], { who: 'apothecary', cast: { apothecary: [0, -2.6], gerald: [1.6, -2.4] } }, `
      apothecary: Oh, you *daft* article. You’ve had us all worried sick. Thirty-nine of them, not eating.
      gerald: Mlem.
      apothecary: He wants to go with you. Part time! He’ll come if you call, and he’ll bring the lads. But he’s to have Sundays.
      !take label
      !learn leechking
      !give gerald 1
      !quest done`),
  ] },
  { id: 'typeo', name: 'Universal Donor', from: 'b.free', gives: 'A tag, and a sit-down.', beats: [
    beat('q.don1', 'Help the big fellow outside the bank', ['bank', 15, -4], { who: 'donor', cast: { donor: [0, -2.6] } }, `
      donor: I want to give some. I’m type O, me. I go with anybody. And they won’t *let* me.
      patch: How often have you been?
      donor: Today?
      patch: …Sit *down*.
      donor: There’s people need it! There’s a whole family up on the east road with the Overdrafts at ’em. I was going to walk up there and give ’em a pint each.
      patch: We’ll go. You stay there. *There*. That’s your job. I’m prescribing you a wall to lean on.`),
    beat('q.don2', 'Clear the east road', ['bank', 78, -20], { r: 9 }, `
      !fight overdraft,bloodmoney,overdraft 9
      * There’s a family, in a cart, very pale, and very much obliged. The smallest one asks whether you’re the big man who comes every day.
      kernel: He’s having a rest. He’s been told to.
      * The smallest one thinks about it, and gives you a biscuit for him.`),
    beat('q.don3', 'Take the big fellow his biscuit', ['bank', 15, -4], { who: 'donor', cast: { donor: [0, -2.6] } }, `
      donor: For *me?* From them?
      * He holds it as if it were made of glass. He’s got hands like spades.
      donor: Nobody ever gave me one *back*, before. D’you know, I went and told a cow about you. I feel ever so odd. I think it’s that I’ve had some *lunch*.
      patch: Once every eight weeks. I mean it. I’ll be checking.
      donor: Do *you* do once every eight weeks, Doctor?
      patch: …
      nix: Oh, he’s *good*.
      !give bloodtype 1
      !tokens 900
      !quest done`),
  ] },
  { id: 'scarf', name: 'Blood Relations', from: 'f.free', gives: 'A pair of rings. Well, one of them.', beats: [
    beat('q.sca1', 'Ask Bly what the matter is', ['feud', 13, -6], { who: 'bly', cast: { bly: [0, -2.6] } }, `
      bly: We’re wed on Saturday, and we’d got the scarf to do the knot with, and it’s been *cut*. Right down the middle. One of the old lot. It’s only habit.
      bly: The other half’s gone up the east hill, with something in it. Some big lump who says that it’s *his*. He says that he had the word “scarf” registered.
      !key scarf`),
    beat('q.sca2', 'Get back the other half, on the hill east of Blood', ['feud', 62, -30], { r: 9 }, `
      * He’s using it to hold up his trousers.
      !fight namesquatter,abandoned,namesquatter 18
      nix: You didn’t even *want* it. You just wanted it to be you who had it.
      * He thinks about it. You can see him getting right to the edge of an idea, and looking over, and coming back.`),
    beat('q.sca3', 'Bring it to the fence', ['feud', 13, -6], { who: 'bly', cast: { bly: [0, -2.6], tibb: [-1.8, -2.6] } }, `
      tibb: It’s two different reds in the middle, now. You can see where it’s joined.
      bly: I like it. It’s the best bit.
      kernel: I’d leave the join showing. It’s where it’s strongest. It’s got the most people in it.
      bly: Would you have this? It’s his uncle’s ring, and my uncle had the other. They were blood brothers, and then they weren’t. We found it down the well.
      !take scarf
      !give bloodbrother 1
      !give garlic 1
      !quest done`),
  ] },
  { id: 'stone', name: 'Blood From a Stone', from: 'd.free', gives: 'Back taxes.', beats: [
    beat('q.sto1', 'See what the taxman is doing to that rock', ['strand', 16, -6], { who: 'stoneman', cast: { stoneman: [0, -2.6] } }, `
      stoneman: Eleven years. Eleven years, I’ve been at this. I’ve *asked* it. I’ve sent it *reminders*. It’s not given me so much as a *drop*.
      nix: It’s a stone.
      stoneman: That’s what they *said* you’d say! “You can’t get blood out of one!” And I said, you *can*, if you’re *thorough!*
      bristle: …There’s a red sort of resin that comes out of rocks, when there’s been a dragon’s-blood tree on them. We grind it for paint. There’s an old tree on the shore, to the south.`),
    beat('q.sto2', 'Look for a dragon’s-blood tree, down the shore', ['strand', 52, 78], { r: 10 }, `
      !fight leaneel,heir,horseshoe 16
      * There’s a stump, older than the harbor, with its roots all down through a boulder. Where the boulder’s split there’s something red, and bright, and slow.
      nix: That’s blood. Out of a *stone*. He’s going to be *unbearable*.`),
    beat('q.sto3', 'Break it to him gently', ['strand', 16, -6], { who: 'stoneman', cast: { stoneman: [0, -2.6] } }, `
      * He holds the little red lump up to the light. He doesn’t say anything at all for quite some time.
      stoneman: I was *right*.
      stoneman: What do I do *now?*
      kernel: You could let the stone go home, sir.
      stoneman: …Yes. Yes, I suppose it’s paid.
      !tokens 5000
      !give palette 2
      !quest done`),
  ] },
  { id: 'mosquito', name: 'The Oldest Vampire', from: 'h.free', gives: 'Something in amber.', beats: [
    beat('q.mos1', 'Find out why nobody in Vial is asleep', ['onedrop', -12, -6], { who: 'wideawake', cast: { wideawake: [0, -2.6] } }, `
      wideawake: You put the lamp out. You lie down. You’ve just got comfortable. And then, right by your ear, *eeeeeeeee*.
      wideawake: And you put the lamp on, and it’s *gone*.
      nix: That’s the worst thing that I’ve ever heard.
      wideawake: My mother had it. *Her* mother had it. All these fellows in capes, coming through here being interesting. They’re *new*. There’s only ever been the one. It lives up in the reeds.`),
    beat('q.mos2', 'Sit up in the dark, in the eastern reeds', ['onedrop', 58, 40], { r: 9, cast: { mosquitoking: [0, -6] } }, `
      !hour 1
      !music shadow
      * You lie down. You’ve just got comfortable.
      * *Eeeeeeeeeeeee.*
      quant: It’s *very big!*
      mosquitoking: Thousands of years, my dear. More of you than every war that you ever had. And who gets the opera cloak? Who gets the *castle?* Some *fop*.
      !fight mosquitoking 22
      !music hope
      * There’s a bit of a silence. Then, all over the valley, one after another, you hear people turning over.`),
    beat('q.mos3', 'Tell Mrs. Hark. In the morning', ['onedrop', -12, -6], { who: 'wideawake', cast: { wideawake: [0, -2.6] } }, `
      !hour 11
      wideawake: I’ve had *nine hours*. I didn’t know what to do with my *face*. I look like a person in a painting!
      kernel: You are, ma’am.
      wideawake: Oh, *you*. You’ve all been so good. Wait there, I’ve a pie.
      !tokens 4000
      !give barrel 2
      !quest done`),
  ] },
  { id: 'cup', name: 'The Fourth Cup', from: 't.gate', gives: 'The chipped one.', beats: [
    beat('q.cup1', 'Go back and see Clod', ['sanatorium', 11, 1], { who: 'clod', cast: { clod: [0, -2.6] } }, `
      clod: Four! There’s four of you! I *said* that I’d miscounted, and I’d counted *right!* I’ve been so upset, and I couldn’t tell what about. I wrote eleven pages.
      kernel: Hello, Clod. That was good tea.
      clod: You never finished it. I’ve kept the pot. There’s a sort of… crust. I wouldn’t advise it. But there was a second pot, and I took it up to the bench at the top, for whoever’d been standing there. I couldn’t think who. I just knew that he’d be *cold*.`),
    beat('q.cup2', 'Climb to the bench above the Sanatorium', ['sanatorium', -40, -40], { r: 9 }, `
      !fight restraint,ghostmodel,restraint 25
      * There’s a bench. There’s a pot in a knitted hat, and a cup with a chip in it, and it’s all laid out very neatly for one.
      * You can see right down over the whole of the west, from here. There are lamps going on.
      * Nobody says anything. Everybody sits down. There’s only the one cup, so it goes along the row.
      kernel: …It’s a nice view, for a watch.
      nix: Budge up.`),
    beat('q.cup3', 'Take the pot back', ['sanatorium', 11, 1], { who: 'clod', cast: { clod: [0, -2.6] } }, `
      clod: Keep the cup. Please. It’s what they do, with cups: you don’t throw out the one somebody likes, only because it’s chipped.
      !give keepfour 1
      !tokens 2500
      !quest done`),
  ] },
  { id: 'rounding', name: 'To the Nearest Sixteenth', from: 's.free', gives: 'A very small charm, for a very small lamp.', beats: [
    beat('q.rou1', 'Ask Pim what she’s counting', ['commons', 10, -4], { who: 'pim', cast: { pim: [0, -2.4] } }, `
      pim: I’m telling everybody the front page, so that they’ll remember it, and I’m keeping a list of who I’ve told. I’ve got *sixty-one*. Only then I told the cow. Does a cow count?
      quant: A cow’s about one!
      pim: And there’s a boy with a cold, so he only heard *some* of it.
      quant: He’s about a half! I haven’t *got* a half! He’s *one!*
      pim: And there’s the old man at the lake, on the west side, but I can’t get to him, because of the dogs.`),
    beat('q.rou2', 'Read the first page to the old man by the western woods', ['commons', -64, 44], { r: 9 }, `
      !fight bloodhound,mosquito,bloodhound 6
      * There’s nobody at the lake. There’s a stool, though, and a rod in a stick, and a sandwich with one bite out of it.
      * {B} reads out the first page anyway. It’s only polite.
      quant: One.`),
    beat('q.rou3', 'Tell Pim that it’s sixty-three', ['commons', 10, -4], { who: 'pim', cast: { pim: [0, -2.4] } }, `
      pim: Was he there?
      bristle: …He’d been. Put him down.
      pim: *Sixty-three!* I’m going to do the *hens!*
      quant: I counted him. He’s one. You’ve got to round them *up*, or they’re gone.
      * {B} looks at the lamp for a moment, and turns its wick a bit higher.
      !give quantdrop 1
      !tokens 400
      !quest done`),
  ] },
];
